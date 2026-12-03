import React, { useState } from 'react';
import { App, TFile } from 'obsidian';
import type { Root } from 'react-dom/client';
import type JournalitPlugin from '../../../main';
import type { PartialTradeFrontmatter } from '../../../types/TradeFrontmatter';
import { t } from '../../../lang/helpers';
import type { TradeNoteRenderer } from '../../trade/TradeNoteRenderer';
import { Button } from '../../ui/Button';
import Checkbox from '../../ui/Checkbox';
import { Select } from '../../core/Select';
import { ShareCard } from '../ShareCard';
import { ShareComposer } from '../ShareComposer';
import {
  TRADE_SHARE_PNL_OPTIONS,
  TRADE_SHARE_SECTION_LABELS,
  type TradeShareImageLayout,
  type TradeSharePresentation,
  type TradeShareSection,
  type TradeSharePnlMode,
} from './tradeShareModel';
import { loadTradeShareSnapshot } from './loadTradeShareSnapshot';
import { JournalitModal } from '../../modals/JournalitModal';
import { SegmentedControl } from '../../shared/SegmentedControl';
import { TradeMotionCardPanel } from './motionCard/TradeMotionCardPanel';
import { useTradeVerification } from './motionCard/useMotionCard';
import { buildMotionCardSource } from './motionCard/motionCardSource';
import { useDisplayFormatter } from '../../../hooks/useDisplayPolicy';
import { useTradeMetrics } from '../../trade/hooks';
import { useVerifiedShareQr } from '../useVerifiedShareLink';
import { shownPublicName } from '../usePublicName';
import { VerifiedShareOptions } from '../VerifiedShareOptions';
import { notifyError } from '../../../utils/notify';

const IMAGE_LAYOUT_OPTION_LABELS = [
  { value: 'current', label: 'template-picker.badge.current' },
  { value: 'carousel', label: 'template.editor.image-layout-carousel' },
  { value: 'stacked', label: 'template.editor.image-layout-stacked' },
] as const;

const TradeSharePanel: React.FC<{
  plugin: JournalitPlugin;
  data: PartialTradeFrontmatter;
  sections: TradeShareSection[];
  accountBalance: number | undefined;
  presentation: TradeSharePresentation;
  renderer: TradeNoteRenderer;
}> = ({ plugin, data, sections, accountBalance, presentation, renderer }) => {
  const [selected, setSelected] = useState<ReadonlySet<TradeShareSection>>(
    () => new Set(sections)
  );
  const [pnlMode, setPnlMode] = useState<TradeSharePnlMode>(() =>
    plugin.settings.trade.displayRMultiples ? 'r' : 'currency'
  );
  const [imageLayout, setImageLayout] =
    useState<TradeShareImageLayout>('current');
  
  const isShown = (section: TradeShareSection) =>
    selected.has(section) && (section !== 'rating' || selected.has('metrics'));
  const { shouldMask } = useDisplayFormatter();
  const { metrics } = useTradeMetrics({
    data,
    breakEvenRange: plugin.settings.trade,
    breakEvenAccountCurrentBalance: presentation.breakEvenAccountCurrentBalance,
  });
  const verification = useTradeVerification(plugin, data, metrics.pnl);
  const source = buildMotionCardSource({
    verification,
    pnlMode,
    isClosed: data.tradeStatus === 'CLOSED',
    masked: shouldMask('pnl'),
  });
  const [verifyOptions, setVerifyOptions] = useState(() => ({
    verifyQr: plugin.settings.display?.verifiedShareMarks ?? true,
    showUsername: false,
  }));
  const verifiedQr = useVerifiedShareQr({
    plugin,
    verification,
    sealed: source?.kind === 'verified' && isShown('header'),
    eligible:
      pnlMode === 'currency' &&
      data.tradeStatus === 'CLOSED' &&
      !shouldMask('pnl') &&
      isShown('header'),
    verifyQr: verifyOptions.verifyQr,
    showUsername: verifyOptions.showUsername,
    netProfitLoss: metrics.pnl,
  });
  const { canVerify, link: verifiedLink } = verifiedQr;
  const verifiedOnly =
    canVerify &&
    verifyOptions.verifyQr &&
    verifiedLink.status !== 'refused' &&
    verifiedLink.status !== 'failed';
  const verifiedClaim =
    source?.kind === 'verified' && verifiedLink.status === 'ready'
      ? {
          label: source.label,
          account: source.account,
          alias: shownPublicName(
            verifiedQr.publicName,
            verifyOptions.showUsername
          ),
          qr: verifiedLink.modules,
        }
      : null;
  return (
    <ShareComposer
      plugin={plugin}
      hasContent={sections.some(isShown)}
      copiedMessage={t('trade.share.copied')}
      failedMessage={t('trade.share.failed')}
      allowHideDollarAmounts={pnlMode !== 'currency'}
      hideDollarAmountsHint={t('share.trade.hide-dollar-hint')}
      exportPending={verifiedQr.pending}
      renderCard={(ref, hideDollarAmounts) => (
        <ShareCard
          ref={ref}
          hideDollarAmounts={hideDollarAmounts}
          verified={verifiedClaim}
          className="journalit-trade-share-card"
        >
          <div className="journalit-trade-view">
            <div className="journalit-trade-note-wrapper">
              {renderer.createShareElement(data, {
                sections: selected,
                pnlMode,
                imageLayout,
                accountBalance,
                hideDollarAmounts,
                verifiedOnly,
                presentation,
              })}
            </div>
          </div>
        </ShareCard>
      )}
    >
      <div className="journalit-review-share-picker-actions">
        <Button
          variant="plain"
          size="small"
          onClick={() => setSelected(new Set(sections))}
        >
          {t('share.review.select-all')}
        </Button>
        <Button
          variant="plain"
          size="small"
          onClick={() => setSelected(new Set())}
        >
          {t('share.review.clear')}
        </Button>
      </div>
      <div className="journalit-review-share-sections">
        <div className="journalit-review-share-section is-flat">
          {sections.map((section) => {
            const disabled = section === 'rating' && !selected.has('metrics');
            return (
              <Checkbox
                key={section}
                className="journalit-review-share-item-row"
                checked={selected.has(section)}
                disabled={disabled}
                onChange={() =>
                  setSelected((current) => {
                    const next = new Set(current);
                    if (next.has(section)) next.delete(section);
                    else next.add(section);
                    return next;
                  })
                }
                label={
                  <span className="journalit-review-share-row-label">
                    {t(TRADE_SHARE_SECTION_LABELS[section])}
                  </span>
                }
                ariaLabel={t(TRADE_SHARE_SECTION_LABELS[section])}
              />
            );
          })}
        </div>
      </div>
      {sections.includes('images') && (
        <Select
          label={t('template.editor.image-layout')}
          value={imageLayout}
          options={IMAGE_LAYOUT_OPTION_LABELS.map(({ value, label }) => ({
            value,
            label: t(label),
          }))}
          onChange={(value) => {
            if (
              value === 'current' ||
              value === 'carousel' ||
              value === 'stacked'
            )
              setImageLayout(value);
          }}
        />
      )}
      <Select
        label={t('template.editor.metric.pnl')}
        value={pnlMode}
        options={TRADE_SHARE_PNL_OPTIONS.map(({ value, label }) => ({
          value,
          label: t(label),
        }))}
        onChange={(value) => {
          if (
            value === 'currency' ||
            value === 'r' ||
            value === 'position-percent' ||
            value === 'account-percent'
          )
            setPnlMode(value);
        }}
      />
      {canVerify && (
        <VerifiedShareOptions
          verifyQr={verifyOptions.verifyQr}
          showUsername={verifyOptions.showUsername}
          publicName={verifiedQr.publicName}
          refused={
            verifiedLink.status === 'refused' ||
            verifiedLink.status === 'failed'
          }
          disabled={false}
          hint={t('share.verified.qr-hint-note')}
          onChange={(changes) =>
            setVerifyOptions((current) => ({ ...current, ...changes }))
          }
        />
      )}
    </ShareComposer>
  );
};

type TradeShareMode = 'note' | 'video-card';

const TradeShareModes: React.FC<
  React.ComponentProps<typeof TradeSharePanel> & {
    sourcePath: string;
    wrapShareSurface: (element: React.ReactElement) => React.ReactElement;
  }
> = ({ sourcePath, wrapShareSurface, ...panel }) => {
  const [mode, setMode] = useState<TradeShareMode>('note');
  return (
    <div className="journalit-trade-share-modes">
      <SegmentedControl<TradeShareMode>
        ariaLabel={t('share.trade.mode-label')}
        fullWidth
        size="small"
        value={mode}
        onChange={setMode}
        options={[
          { value: 'note', label: t('share.trade.mode-note') },
          { value: 'video-card', label: t('share.trade.mode-video-card') },
        ]}
      />
      {mode === 'note'
        ? wrapShareSurface(<TradeSharePanel {...panel} />)
        : wrapShareSurface(
            <TradeMotionCardPanel
              plugin={panel.plugin}
              data={panel.data}
              sourcePath={sourcePath}
              accountBalance={panel.accountBalance}
              breakEvenAccountCurrentBalance={
                panel.presentation.breakEvenAccountCurrentBalance
              }
            />
          )}
    </div>
  );
};

export class TradeShareModal extends JournalitModal {
  private root: Root | null = null;
  constructor(
    app: App,
    private readonly plugin: JournalitPlugin,
    private readonly file: TFile,
    private readonly sections: TradeShareSection[],
    private readonly renderer: TradeNoteRenderer
  ) {
    super(app);
  }

  async onOpen(): Promise<void> {
    this.titleEl.setText(t('share.trade.modal-title'));
    this.modalEl.addClass('journalit-modal', 'journalit-review-share-modal');
    const mountPoint = this.contentEl.createDiv({
      cls: 'journalit-review-share-root',
    });
    mountPoint.setText(t('common.loading'));
    try {
      const [{ createRoot }, snapshot] = await Promise.all([
        import('react-dom/client'),
        loadTradeShareSnapshot(this.plugin, this.file, this.renderer),
      ]);
      
      
      if (!mountPoint.isConnected) return;
      this.root = createRoot(mountPoint);
      this.root.render(
        <TradeShareModes
          plugin={this.plugin}
          {...snapshot}
          sections={this.sections}
          renderer={this.renderer}
          sourcePath={this.file.path}
          wrapShareSurface={(element) =>
            this.renderer.wrapShareElement(snapshot.data, element)
          }
        />
      );
    } catch (error) {
      console.error('[Journalit] Failed to open trade share:', error);
      notifyError(t('trade.share.failed'));
      this.close();
    }
  }

  onClose(): void {
    this.root?.unmount();
    this.root = null;
    this.contentEl.empty();
  }
}
