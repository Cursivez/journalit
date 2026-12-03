import React, { useCallback, useMemo, useState } from 'react';
import type { Component } from 'obsidian';

import type JournalitPlugin from '../../main';
import type { Setup } from '../../services/setup/types';
import {
  prioritizeSetupLinkedNote,
  replaceSetupLinkedNotePath,
} from '../../services/setup/linkedNotePaths';
import { getSetupHistoryDateRange } from '../../services/setup/setupHistoryRange';
import { t, tPlural } from '../../lang/helpers';
import { useDisplayFormatter } from '../../hooks/useDisplayPolicy';
import { useGuideAction, useGuideTarget } from '../../guides/GuideRuntimeLayer';
import {
  SETUPS_BACK_BUTTON_TARGET_ID,
  SETUPS_DETAIL_ACTIONS_TARGET_ID,
  SETUPS_DETAIL_CONTEXT_TARGET_ID,
  SETUPS_DETAIL_HEADER_TARGET_ID,
  SETUPS_DETAIL_PLAYBOOK_TARGET_ID,
  SETUPS_OVERVIEW_OPENED_ACTION_ID,
} from '../../guides/setupsGuideIds';
import { openTradeLogWithFilters } from '../../utils/openTradeLogWithFilters';
import { openImageGalleryWithFilters } from '../../utils/openImageGalleryWithFilters';
import { FullscreenImageViewer } from '../image/FullscreenImageViewer';
import { FullscreenPortal } from '../image/FullscreenPortal';
import { MediaPreview } from '../image/MediaPreview';
import { EntityDetailHeader } from '../shared/entity/EntityDetailHeader';
import {
  EntityLinkedNotesSection,
  EntityNotebookPanel,
} from '../shared/entity/EntityNotebook';
import {
  EntityCountRail,
  EntityHealthBar,
} from '../shared/entity/EntityHealthBar';
import { EntityIconButton } from '../shared/entity/EntityIconButton';
import { Button } from '../ui/Button';
import { EntityNeedsAttentionPanel } from '../shared/entity/EntityNeedsAttentionPanel';
import { Edit, Image, ScanSearch } from '../shared/icons/ObsidianIcon';
import { SetupStatusBadge } from './SetupStatusBadge';
import { SetupTagSummary } from './SetupTags';
import { SetupRulesPanel } from './SetupRulesPanel';
import { SetupDetailPerformanceSection } from './SetupDetailPerformanceSection';
import type {
  SetupLinkedTrade,
  SetupViewModel,
  SetupsViewState,
} from './setupsViewTypes';
import {
  buildSetupAttentionItems,
  getRecentSetupScreenshots,
  getSetupBriefHealthItems,
  getSetupBriefProfileRows,
  getSetupTradeLogFilterLabels,
} from './setupsViewModel';
import { formatSetupTradeCount } from './SetupTradeCount';

export const SetupDetailPage: React.FC<{
  hoverParent: Component;
  plugin: JournalitPlugin;
  viewModel: SetupViewModel;
  linkedTrades: SetupLinkedTrade[];
  onBack: () => void;
  onEditSetup: (setup: Setup) => void;
}> = ({
  hoverParent,
  plugin,
  viewModel,
  linkedTrades,
  onBack,
  onEditSetup,
}) => {
  const { setup } = viewModel;
  const emitGuideAction = useGuideAction();
  const registerBackButtonTarget = useGuideTarget(SETUPS_BACK_BUTTON_TARGET_ID);
  const registerDetailHeaderTarget = useGuideTarget(
    SETUPS_DETAIL_HEADER_TARGET_ID
  );
  const registerDetailActionsTarget = useGuideTarget(
    SETUPS_DETAIL_ACTIONS_TARGET_ID
  );
  const handleBack = () => {
    onBack();
    emitGuideAction(SETUPS_OVERVIEW_OPENED_ACTION_ID);
  };
  const handleViewTrades = () => {
    void openTradeLogWithFilters(plugin, {
      setups: getSetupTradeLogFilterLabels(setup),
    });
  };
  const handleViewGallery = () => {
    void openImageGalleryWithFilters(plugin, {
      setups: getSetupTradeLogFilterLabels(setup),
    });
  };

  return (
    <div className="journalit-entity-view journalit-setups-view">
      <div className="journalit-entity-page journalit-setups-detail">
        <EntityDetailHeader
          title={setup.name}
          backLabel={t('setups.view.detail.back')}
          onBack={handleBack}
          badges={<SetupStatusBadge status={setup.status} />}
          headerRef={registerDetailHeaderTarget}
          backButtonRef={registerBackButtonTarget}
          actionsRef={registerDetailActionsTarget}
          actions={
            <>
              <EntityIconButton
                ariaLabel={t('setups.view.detail.action.view-trades')}
                onClick={handleViewTrades}
              >
                <ScanSearch size={16} />
              </EntityIconButton>
              <EntityIconButton
                ariaLabel={t('setups.view.detail.action.gallery')}
                onClick={handleViewGallery}
              >
                <Image size={16} />
              </EntityIconButton>
              <EntityIconButton
                ariaLabel={t('setups.view.detail.action.edit')}
                onClick={() => onEditSetup(setup)}
              >
                <Edit size={16} />
              </EntityIconButton>
            </>
          }
        />

        <SetupDetailScaffold
          hoverParent={hoverParent}
          plugin={plugin}
          viewModel={viewModel}
          linkedTrades={linkedTrades}
          onEditSetup={onEditSetup}
          onViewGallery={handleViewGallery}
        />
      </div>
    </div>
  );
};

SetupDetailPage.displayName = 'SetupDetailPage';

export function openSetupsOverview(
  _plugin: JournalitPlugin,
  onStateChange: (state: SetupsViewState) => void
): void {
  onStateChange({ page: 'overview' });
}

export async function loadSetupMissedTradeData(
  plugin: JournalitPlugin
): Promise<Array<Record<string, unknown>>> {
  const missedTradeService =
    await plugin.serviceManager.getMissedTradeService();
  const { startDate, endDate } = getSetupHistoryDateRange();
  const files = await missedTradeService.getMissedTrades(startDate, endDate);

  return Promise.all(
    files.map(async (file) => ({
      ...(await plugin.tradeService.readFrontmatter(file)),
      path: file.path,
    }))
  );
}

const SetupDetailScaffold: React.FC<{
  hoverParent: Component;
  plugin: JournalitPlugin;
  viewModel: SetupViewModel;
  linkedTrades: SetupLinkedTrade[];
  onEditSetup: (setup: Setup) => void;
  onViewGallery: () => void;
}> = ({
  hoverParent,
  plugin,
  viewModel,
  linkedTrades,
  onEditSetup,
  onViewGallery,
}) => {
  return (
    <SetupDetailPerformanceSection
      plugin={plugin}
      viewModel={viewModel}
      linkedTrades={linkedTrades}
      main={<SetupPlaybookPanel plugin={plugin} setup={viewModel.setup} />}
      aside={
        <>
          <SetupRulesPanel plugin={plugin} setup={viewModel.setup} />
          <SetupBriefPanel
            hoverParent={hoverParent}
            plugin={plugin}
            viewModel={viewModel}
            linkedTrades={linkedTrades}
            onEditSetup={onEditSetup}
            onViewGallery={onViewGallery}
          />
        </>
      }
    />
  );
};

SetupDetailScaffold.displayName = 'SetupDetailScaffold';

const SetupPlaybookPanel: React.FC<{
  plugin: JournalitPlugin;
  setup: Setup;
}> = ({ plugin, setup }) => {
  const registerDetailPlaybookTarget = useGuideTarget(
    SETUPS_DETAIL_PLAYBOOK_TARGET_ID
  );
  const handleLinkNote = useCallback(
    async (filePath: string) => {
      const setupService = await plugin.serviceManager.getSetupService();
      await setupService.updateSetup(setup.id, {
        linkedNotes: prioritizeSetupLinkedNote(setup.linkedNotes, filePath),
      });
    },
    [plugin, setup.id, setup.linkedNotes]
  );
  const handleLinkedNoteRenamed = useCallback(
    async (newPath: string, oldPath: string) => {
      const setupService = await plugin.serviceManager.getSetupService();
      await setupService.updateSetup(setup.id, {
        linkedNotes: replaceSetupLinkedNotePath(
          setup.linkedNotes,
          oldPath,
          newPath
        ),
      });
    },
    [plugin, setup.id, setup.linkedNotes]
  );

  return (
    <EntityNotebookPanel
      plugin={plugin}
      title={t('setups.view.detail.playbook')}
      entityId={setup.id}
      linkedNotes={setup.linkedNotes}
      inlineMarkdown={setup.playbookMarkdown}
      sourcePath={setup.filePath ?? ''}
      emptyMessage={t('setups.view.detail.no-playbook-note')}
      emptyNoteMessage={t('setups.view.detail.empty-playbook-note')}
      onLinkNote={handleLinkNote}
      onLinkedNoteRenamed={handleLinkedNoteRenamed}
      sectionRef={registerDetailPlaybookTarget}
    />
  );
};

SetupPlaybookPanel.displayName = 'SetupPlaybookPanel';

const SetupBriefPanel: React.FC<{
  hoverParent: Component;
  plugin: JournalitPlugin;
  viewModel: SetupViewModel;
  linkedTrades: SetupLinkedTrade[];
  onEditSetup: (setup: Setup) => void;
  onViewGallery: () => void;
}> = ({
  hoverParent,
  plugin,
  viewModel,
  linkedTrades,
  onEditSetup,
  onViewGallery,
}) => {
  const { setup } = viewModel;
  const registerDetailContextTarget = useGuideTarget(
    SETUPS_DETAIL_CONTEXT_TARGET_ID
  );
  const [fullscreenScreenshotIndex, setFullscreenScreenshotIndex] = useState<
    number | null
  >(null);
  const screenshots = getRecentSetupScreenshots(linkedTrades);
  const healthItems = getSetupBriefHealthItems(
    setup,
    linkedTrades.length,
    screenshots.length
  );
  const completedHealthItems = healthItems.filter((item) => item.complete);
  const healthPercent = Math.round(
    (completedHealthItems.length / Math.max(1, healthItems.length)) * 100
  );
  const profileRows = getSetupBriefProfileRows(
    setup,
    plugin.settings.sessionMode.sessionWindows
  );
  const screenshotPreview = screenshots.slice(0, 3);
  const countItems = [
    splitCountLabel(
      tPlural('setups.view.detail.brief.count.rules', setup.rules.length, {
        count: String(setup.rules.length),
      })
    ),
    splitCountLabel(
      tPlural(
        'setups.view.detail.brief.count.notes',
        setup.linkedNotes.length,
        {
          count: String(setup.linkedNotes.length),
        }
      )
    ),
    splitCountLabel(
      tPlural('setups.view.detail.brief.count.images', screenshots.length, {
        count: String(screenshots.length),
      })
    ),
    splitCountLabel(formatSetupTradeCount(linkedTrades.length)),
  ];

  const currentFullscreenIndex =
    fullscreenScreenshotIndex === null
      ? 0
      : Math.min(fullscreenScreenshotIndex, screenshots.length - 1);
  const currentFullscreenScreenshot = screenshots[currentFullscreenIndex];

  return (
    <>
      <aside
        className="journalit-entity-page__section journalit-entity-brief"
        ref={registerDetailContextTarget}
      >
        <section className="journalit-entity-brief__section">
          <div className="journalit-entity-brief__section-header">
            <h2>{t('setups.view.detail.brief.health')}</h2>
            <span className="journalit-entity-brief__health-value">
              {healthPercent}%
            </span>
          </div>
          <EntityHealthBar segments={healthItems} />
          <EntityCountRail items={countItems} />
        </section>

        <SetupNeedsAttentionPanel
          viewModel={viewModel}
          linkedTrades={linkedTrades}
        />

        {profileRows.length > 0 || setup.tags.length > 0 ? (
          <section className="journalit-entity-brief__section">
            <h2>{t('setups.view.detail.brief.profile')}</h2>
            <dl className="journalit-entity-brief__profile-list">
              {profileRows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
              {setup.tags.length > 0 ? (
                <div>
                  <dt>{t('setups.view.tags')}</dt>
                  <dd>
                    <SetupTagSummary tags={setup.tags} />
                  </dd>
                </div>
              ) : null}
            </dl>
          </section>
        ) : null}

        <EntityLinkedNotesSection
          plugin={plugin}
          hoverParent={hoverParent}
          sourcePath={setup.filePath ?? ''}
          linkedNotes={setup.linkedNotes}
          onEdit={() => onEditSetup(setup)}
        />

        <section className="journalit-entity-brief__section journalit-entity-brief__screenshots-section">
          <div className="journalit-entity-brief__section-header">
            <h2>
              {t('setups.view.detail.brief.screenshots', {
                count: String(screenshots.length),
              })}
            </h2>
            {screenshots.length > screenshotPreview.length ? (
              <Button
                variant="link"
                className="journalit-entity-brief__view-all"
                onClick={onViewGallery}
              >
                {t('setups.view.detail.brief.view-all')}
              </Button>
            ) : null}
          </div>
          {screenshotPreview.length === 0 ? (
            <p className="journalit-entity-muted">
              {t('setups.view.detail.brief.no-screenshots')}
            </p>
          ) : (
            <div className="journalit-entity-brief__screenshot-grid">
              {screenshotPreview.map((screenshot, index) => (
                <button
                  aria-label={t('setups.view.detail.brief.screenshot-open', {
                    index: String(index + 1),
                  })}
                  className="journalit-entity-brief__screenshot-button"
                  key={screenshot.key}
                  onClick={() => setFullscreenScreenshotIndex(index)}
                >
                  <MediaPreview
                    app={plugin.app}
                    alt={t('setups.view.detail.brief.screenshot-alt', {
                      index: String(index + 1),
                    })}
                    displayPath={screenshot.imagePath}
                    imageClassName="journalit-entity-brief__screenshot"
                    path={screenshot.imagePath}
                    sourcePath={screenshot.sourcePath}
                    useResolveMediaPath
                  />
                </button>
              ))}
            </div>
          )}
        </section>
      </aside>

      <FullscreenPortal
        isOpen={fullscreenScreenshotIndex !== null}
        onClose={() => setFullscreenScreenshotIndex(null)}
        portalId="journalit-setups-screenshot-fullscreen-portal"
      >
        {currentFullscreenScreenshot ? (
          <FullscreenImageViewer
            alt={t('setups.view.detail.brief.screenshot-alt', {
              index: String(currentFullscreenIndex + 1),
            })}
            imagePath={currentFullscreenScreenshot.imagePath}
            sourcePath={currentFullscreenScreenshot.sourcePath}
            navigationContext={{
              images: screenshots.map((screenshot) => screenshot.imagePath),
              currentIndex: currentFullscreenIndex,
              onNavigate: setFullscreenScreenshotIndex,
              altPrefix: setup.name,
              useResolveMediaPath: true,
              sourcePath: currentFullscreenScreenshot.sourcePath,
            }}
            onClose={() => setFullscreenScreenshotIndex(null)}
            useResolveMediaPath
          />
        ) : null}
      </FullscreenPortal>
    </>
  );
};

SetupBriefPanel.displayName = 'SetupBriefPanel';

const SetupNeedsAttentionPanel: React.FC<{
  viewModel: SetupViewModel;
  linkedTrades: SetupLinkedTrade[];
}> = ({ viewModel, linkedTrades }) => {
  const { shouldMask } = useDisplayFormatter();
  const screenshotCount = getRecentSetupScreenshots(linkedTrades).length;
  const isPerformanceMasked = shouldMask('pnl') || shouldMask('metric');
  const items = useMemo(
    () =>
      buildSetupAttentionItems(
        viewModel,
        linkedTrades,
        screenshotCount,
        isPerformanceMasked
      ),
    [isPerformanceMasked, linkedTrades, screenshotCount, viewModel]
  );

  if (items.length === 0) return null;

  return (
    <EntityNeedsAttentionPanel
      key={viewModel.setup.id}
      className="journalit-entity-brief__attention"
      items={items}
      title={t('setups.view.detail.attention.title')}
      countLabel={tPlural('setups.view.detail.attention.count', items.length)}
      emptyLabel={t('setups.view.detail.attention.empty')}
      showLessLabel={t('setups.view.detail.attention.show-less')}
      getShowMoreLabel={(hiddenCount) =>
        t('setups.view.detail.attention.show-more', {
          count: String(hiddenCount),
        })
      }
    />
  );
};

SetupNeedsAttentionPanel.displayName = 'SetupNeedsAttentionPanel';

function splitCountLabel(text: string): { value: string; label: string } {
  const [value, ...labelParts] = text.split(' ');

  return {
    value,
    label: labelParts.join(' '),
  };
}
