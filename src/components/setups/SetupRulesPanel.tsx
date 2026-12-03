import React, { useCallback, useMemo, useState, type Ref } from 'react';

import type JournalitPlugin from '../../main';
import type {
  Setup,
  SetupRule,
  SetupRuleCategory,
  SetupRuleGroup,
} from '../../services/setup/types';
import { t, type TranslationKey } from '../../lang/helpers';
import { useGuideTarget } from '../../guides/GuideRuntimeLayer';
import { SETUPS_DETAIL_RULES_TARGET_ID } from '../../guides/setupsGuideIds';
import { Tooltip } from '../shared/Tooltip';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Ban,
  BookOpen,
  CheckCircle,
  ClipboardCheck,
  Edit,
  Globe,
  Plus,
  Shield,
  Trash2,
  type ObsidianIconComponent,
} from '../shared/icons/ObsidianIcon';
import { Button } from '../ui/Button';
import Checkbox from '../ui/Checkbox';
import { Input } from '../core/Input';
import { TextArea } from '../core/TextArea';
import type { SetupRuleGroupViewModel } from './setupsViewTypes';
import {
  buildEditableRuleGroups,
  buildSetupRuleGroups,
  getCategoryForRuleGroupId,
  getFallbackRuleGroupId,
  getFallbackSetupRuleGroup,
} from './setupsViewModel';
import { DropdownSelect } from '../shared/DropdownSelect';
import {
  FormDrawer,
  useFormDrawerCloseState,
  type FormDrawerCloseHandle,
} from '../shared/drawer/FormDrawer';
import { DrawerBody, DrawerFooter } from '../shared/drawer/Drawer';
import { IconButton } from '../ui/IconButton';
import { notifyError } from '../../utils/notify';

export const SetupRulesPanel: React.FC<{
  plugin: JournalitPlugin;
  setup: Setup;
}> = ({ plugin, setup }) => {
  const registerDetailRulesTarget = useGuideTarget(
    SETUPS_DETAIL_RULES_TARGET_ID
  );
  const groups = useMemo(() => buildSetupRuleGroups(setup), [setup]);
  const handleEditRules = useCallback(() => {
    openSetupRulesDrawer(plugin, setup);
  }, [plugin, setup]);
  const [isApplyingTemplate, setIsApplyingTemplate] = useState(false);
  const handleApplyTemplate = useCallback(async () => {
    const template = createDefaultPlaybookRuleTemplate();
    setIsApplyingTemplate(true);
    try {
      const service = await plugin.serviceManager.getSetupService();
      await service.updateSetup(setup.id, template);
    } catch (error) {
      console.error(
        '[Journalit] Failed to apply setup playbook template:',
        error
      );
      notifyError(t('setups.view.detail.rules.template-error'));
    } finally {
      setIsApplyingTemplate(false);
    }
  }, [plugin.serviceManager, setup.id]);

  return (
    <aside
      className="journalit-entity-page__section journalit-setups-rules-panel"
      ref={registerDetailRulesTarget}
    >
      <header className="journalit-setups-rules-panel__header">
        <h2 className="journalit-entity-page__title">
          {t('setups.view.detail.rules')}
        </h2>
        <IconButton
          className="journalit-entity-icon-button journalit-entity-detail-action-icon"
          onClick={handleEditRules}
          ariaLabel={t('setups.view.detail.rules.edit')}
        >
          <Edit size={15} />
        </IconButton>
      </header>

      {groups.length === 0 ? (
        <div className="journalit-setups-rules-panel__empty">
          <div>
            <h3>{t('setups.view.detail.rules.empty-title')}</h3>
          </div>
          <div className="journalit-setups-rules-panel__template-preview">
            {getDefaultPlaybookRuleGroupPreview().map(({ Icon, label }) => (
              <span key={label}>
                <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
          <div className="journalit-setups-rules-panel__empty-actions">
            <Button
              variant="primary"
              size="small"
              className="journalit-entity-button journalit-entity-button--primary"
              onClick={() => void handleApplyTemplate()}
              disabled={isApplyingTemplate}
            >
              <BookOpen size={15} strokeWidth={1.9} aria-hidden="true" />
              {isApplyingTemplate
                ? t('setups.view.detail.rules.applying-template')
                : t('setups.view.detail.rules.use-template')}
            </Button>
            <Button
              variant="secondary"
              size="small"
              className="journalit-entity-button journalit-entity-button--ghost"
              onClick={handleEditRules}
            >
              <Plus size={15} strokeWidth={1.9} aria-hidden="true" />
              {t('setups.view.detail.rules.add-custom')}
            </Button>
          </div>
        </div>
      ) : (
        <div className="journalit-setups-rules-panel__body">
          <div className="journalit-setups-rules-panel__meta">
            {t('setups.view.detail.rules.summary', {
              count: String(setup.rules.length),
              groups: String(groups.length),
            })}
          </div>
          <div className="journalit-setups-rules-grouped-chips">
            {groups.map((group) => (
              <SetupRulesChipGroup group={group} key={group.id} />
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

SetupRulesPanel.displayName = 'SetupRulesPanel';

const SetupRulesChipGroup: React.FC<{ group: SetupRuleGroupViewModel }> = ({
  group,
}) => {
  return (
    <section className="journalit-setups-rules-chip-group">
      <h3>{group.label}</h3>
      <ul className="journalit-setups-rules-chip-list">
        {group.rules.map((rule) => (
          <SetupRuleChip key={rule.id} rule={rule} />
        ))}
      </ul>
    </section>
  );
};

SetupRulesChipGroup.displayName = 'SetupRulesChipGroup';

const SetupRuleChip: React.FC<{ rule: SetupRule }> = ({ rule }) => {
  const tooltip = rule.description?.trim();
  const chip = (
    <div className="journalit-setups-rule-chip__content">
      <CheckCircle size={14} strokeWidth={2.1} />
      <span>{rule.label}</span>
    </div>
  );

  return (
    <li className="journalit-setups-rule-chip">
      {tooltip ? (
        <Tooltip
          content={
            <div className="journalit-setups-rule-chip-tooltip">{tooltip}</div>
          }
          delay={80}
          instantHide
          preferredPosition="top"
          triggerClassName="journalit-setups-rule-chip__tooltip-trigger"
        >
          {chip}
        </Tooltip>
      ) : (
        chip
      )}
    </li>
  );
};

SetupRuleChip.displayName = 'SetupRuleChip';

interface EditableSetupRule extends SetupRule {
  draftId: string;
}

function moveSetupRuleWithinGroup<
  T extends {
    draftId: string;
    groupId?: string;
  },
>(rules: T[], draftId: string, direction: -1 | 1): T[] {
  const index = rules.findIndex((rule) => rule.draftId === draftId);
  if (index < 0) return rules;
  const rule = rules[index];
  const groupRules = rules.filter(
    (candidate) => candidate.groupId === rule.groupId
  );
  const groupIndex = groupRules.findIndex(
    (candidate) => candidate.draftId === draftId
  );
  const adjacentRule = groupRules[groupIndex + direction];
  if (!adjacentRule) return rules;
  const nextIndex = rules.findIndex(
    (candidate) => candidate.draftId === adjacentRule.draftId
  );
  const next = [...rules];
  [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
  return next;
}

const SetupRuleGroupsEditor: React.FC<{
  ruleGroups: SetupRuleGroup[];
  onAddGroup: () => void;
  onDeleteGroup: (groupId: string) => void;
  onUpdateGroupName: (groupId: string, name: string) => void;
}> = ({ ruleGroups, onAddGroup, onDeleteGroup, onUpdateGroupName }) => (
  <section className="journalit-setups-rules-editor__groups">
    <div className="journalit-setups-rules-editor__section-header">
      <span>{t('setups.view.detail.rules.groups')}</span>
      <Button
        variant="secondary"
        size="small"
        className="journalit-setup-secondary-action-button"
        onClick={onAddGroup}
      >
        <Plus size={14} />
        {t('setups.view.detail.rules.add-group')}
      </Button>
    </div>
    {ruleGroups.map((group) => (
      <div className="journalit-setups-rules-editor__group-name" key={group.id}>
        <Input
          aria-label={t('setups.view.detail.rules.field.group')}
          type="text"
          containerClassName="journalit-setups-rules-editor__group-name-field"
          value={group.name}
          onChange={(name) => onUpdateGroupName(group.id, name)}
        />
        <IconButton
          className="journalit-entity-icon-button"
          onClick={() => onDeleteGroup(group.id)}
          ariaLabel={`${t('button.delete')} ${group.name}`}
        >
          <Trash2 size={14} />
        </IconButton>
      </div>
    ))}
  </section>
);

SetupRuleGroupsEditor.displayName = 'SetupRuleGroupsEditor';

const SetupRuleEditorRow: React.FC<{
  index: number;
  isFirst: boolean;
  isLast: boolean;
  rule: EditableSetupRule;
  ruleGroups: SetupRuleGroup[];
  onDelete: (draftId: string) => void;
  onMove: (draftId: string, direction: -1 | 1) => void;
  onUpdate: <K extends keyof EditableSetupRule>(
    draftId: string,
    key: K,
    value: EditableSetupRule[K]
  ) => void;
}> = ({
  index,
  isFirst,
  isLast,
  rule,
  ruleGroups,
  onDelete,
  onMove,
  onUpdate,
}) => (
  <div className="journalit-setups-rules-editor-row">
    <div className="journalit-setups-rules-editor-row__order">{index + 1}</div>
    <div className="journalit-setups-rules-editor-row__fields">
      <label>
        <span>{t('setups.view.detail.rules.field.label')}</span>
        <Input
          type="text"
          value={rule.label}
          onChange={(label) => onUpdate(rule.draftId, 'label', label)}
        />
      </label>
      <label>
        <span>{t('setups.view.detail.rules.field.description')}</span>
        <TextArea
          rows={2}
          value={rule.description ?? ''}
          onChange={(description) =>
            onUpdate(rule.draftId, 'description', description)
          }
        />
      </label>
      <div className="journalit-setups-rules-editor-row__meta">
        <label>
          <span>{t('setups.view.detail.rules.field.group')}</span>
          <DropdownSelect
            ariaLabel={t('setups.view.detail.rules.field.group')}
            value={String(
              rule.groupId ?? getFallbackRuleGroupId(rule.category)
            )}
            options={ruleGroups.map((group) => ({
              value: group.id,
              label: group.name,
            }))}
            onChange={(nextValue) => {
              const groupId = nextValue;
              onUpdate(rule.draftId, 'groupId', groupId);
              onUpdate(
                rule.draftId,
                'category',
                getCategoryForRuleGroupId(groupId)
              );
            }}
          />
        </label>
        <Checkbox
          className="journalit-setups-rules-editor-row__required"
          checked={rule.required}
          onChange={(required) => onUpdate(rule.draftId, 'required', required)}
          label={t('setups.view.detail.rule.required')}
        />
      </div>
    </div>
    <div className="journalit-setups-rules-editor-row__actions">
      <IconButton
        className="journalit-entity-icon-button"
        onClick={() => onMove(rule.draftId, -1)}
        disabled={isFirst}
        ariaLabel={t('setups.view.detail.rules.move-up')}
      >
        <ArrowUp size={14} />
      </IconButton>
      <IconButton
        className="journalit-entity-icon-button"
        onClick={() => onMove(rule.draftId, 1)}
        disabled={isLast}
        ariaLabel={t('setups.view.detail.rules.move-down')}
      >
        <ArrowDown size={14} />
      </IconButton>
      <IconButton
        className="journalit-entity-icon-button"
        onClick={() => onDelete(rule.draftId)}
        ariaLabel={t('setups.view.detail.rules.delete')}
      >
        <Trash2 size={14} />
      </IconButton>
    </div>
  </div>
);

SetupRuleEditorRow.displayName = 'SetupRuleEditorRow';

const SetupRulesEditor: React.FC<{
  plugin: JournalitPlugin;
  setup: Setup;
  requestClose: () => void;
  closeDrawer: () => void;
  closeHandle: Ref<FormDrawerCloseHandle>;
}> = ({ plugin, setup, requestClose, closeDrawer, closeHandle }) => {
  const initialRuleGroups = useMemo(
    () => buildEditableRuleGroups(setup),
    [setup]
  );
  const [ruleGroups, setRuleGroups] =
    useState<SetupRuleGroup[]>(initialRuleGroups);
  const [rules, setRules] = useState<EditableSetupRule[]>(() =>
    setup.rules.map((rule) => ({
      ...rule,
      groupId: rule.groupId ?? getFallbackRuleGroupId(rule.category),
      draftId: rule.id,
    }))
  );
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [initialDraft] = useState(() => JSON.stringify({ rules, ruleGroups }));
  const hasUnsavedInput = useCallback(
    () => JSON.stringify({ rules, ruleGroups }) !== initialDraft,
    [initialDraft, ruleGroups, rules]
  );
  useFormDrawerCloseState(closeHandle, saving, hasUnsavedInput);

  const handleAddRule = useCallback(() => {
    const targetGroup = ruleGroups[0] ?? getFallbackSetupRuleGroup('entry');
    if (ruleGroups.length === 0) {
      setRuleGroups([targetGroup]);
    }
    setRules((current) => [
      ...current,
      {
        id: createSetupRuleId(),
        draftId: createSetupRuleId(),
        label: '',
        description: '',
        category: 'entry',
        groupId: targetGroup.id,
        required: true,
        order: current.length,
      },
    ]);
  }, [ruleGroups]);

  const handleUseTemplate = useCallback(() => {
    const template = createDefaultPlaybookRuleTemplate();
    setRuleGroups(template.ruleGroups);
    setRules(
      template.rules.map((rule) => ({
        ...rule,
        draftId: rule.id,
      }))
    );
    setValidationError(null);
  }, []);

  const handleAddGroup = useCallback(() => {
    setRuleGroups((current) => [
      ...current,
      {
        id: createSetupRuleGroupId(),
        name: t('setups.view.detail.rules.new-group'),
        order: current.length,
      },
    ]);
  }, []);

  const handleUpdateGroupName = useCallback((groupId: string, name: string) => {
    setRuleGroups((current) =>
      current.map((group) =>
        group.id === groupId ? { ...group, name } : group
      )
    );
  }, []);

  const handleDeleteGroup = useCallback((groupId: string) => {
    setRuleGroups((current) => current.filter((group) => group.id !== groupId));
    setRules((current) => current.filter((rule) => rule.groupId !== groupId));
  }, []);

  const handleUpdateRule = useCallback(
    <K extends keyof EditableSetupRule>(
      draftId: string,
      key: K,
      value: EditableSetupRule[K]
    ) => {
      setRules((current) =>
        current.map((rule) =>
          rule.draftId === draftId ? { ...rule, [key]: value } : rule
        )
      );
    },
    []
  );

  const handleDeleteRule = useCallback((draftId: string) => {
    setRules((current) => current.filter((rule) => rule.draftId !== draftId));
  }, []);

  const handleMoveRule = useCallback((draftId: string, direction: -1 | 1) => {
    setRules((current) =>
      moveSetupRuleWithinGroup(current, draftId, direction)
    );
  }, []);

  const handleSave = useCallback(async () => {
    const hasBlankRule = rules.some((rule) => rule.label.trim().length === 0);
    if (hasBlankRule) {
      setValidationError(t('setups.view.detail.rules.validation-label'));
      return;
    }
    const hasBlankGroup = ruleGroups.some(
      (group) => group.name.trim().length === 0
    );
    if (hasBlankGroup) {
      setValidationError(t('setups.view.detail.rules.validation-group'));
      return;
    }

    const normalizedRuleGroups = ruleGroups.map(
      (group, index): SetupRuleGroup => ({
        id: group.id,
        name: group.name.trim(),
        order: index,
      })
    );

    const normalizedRules = rules.map((rule, index): SetupRule => ({
      id: rule.id,
      label: rule.label.trim(),
      description: rule.description?.trim() || undefined,
      category: rule.category,
      groupId: rule.groupId,
      required: rule.required,
      order: index,
    }));

    setSaving(true);
    try {
      const service = await plugin.serviceManager.getSetupService();
      await service.updateSetup(setup.id, {
        rules: normalizedRules,
        ruleGroups: normalizedRuleGroups,
      });
      closeDrawer();
    } catch (error) {
      console.error('[Journalit] Failed to save setup rules:', error);
      notifyError(t('setups.view.detail.rules.save-error'));
    } finally {
      setSaving(false);
    }
  }, [closeDrawer, plugin.serviceManager, ruleGroups, rules, setup.id]);

  return (
    <DrawerBody scroll="nested">
      <div className="journalit-setups-rules-editor">
        <div className="journalit-setups-rules-editor__body">
          {validationError ? (
            <div className="journalit-setups-rules-editor__error">
              {validationError}
            </div>
          ) : null}
          <SetupRuleGroupsEditor
            ruleGroups={ruleGroups}
            onAddGroup={handleAddGroup}
            onDeleteGroup={handleDeleteGroup}
            onUpdateGroupName={handleUpdateGroupName}
          />
          {rules.length === 0 ? (
            <div className="journalit-setups-rules-editor__empty">
              <h3>{t('setups.view.detail.rules.empty-title')}</h3>
              <Button
                variant="primary"
                size="small"
                className="journalit-entity-button journalit-entity-button--primary"
                onClick={handleUseTemplate}
              >
                {t('setups.view.detail.rules.use-template')}
              </Button>
            </div>
          ) : (
            rules.map((rule, index) => {
              const groupRules = rules.filter(
                (candidate) => candidate.groupId === rule.groupId
              );
              const groupIndex = groupRules.findIndex(
                (candidate) => candidate.draftId === rule.draftId
              );
              return (
                <SetupRuleEditorRow
                  index={index}
                  isFirst={groupIndex === 0}
                  isLast={groupIndex === groupRules.length - 1}
                  key={rule.draftId}
                  rule={rule}
                  ruleGroups={ruleGroups}
                  onDelete={handleDeleteRule}
                  onMove={handleMoveRule}
                  onUpdate={handleUpdateRule}
                />
              );
            })
          )}
        </div>

        <DrawerFooter>
          <footer className="journalit-setups-rules-editor__footer">
            <Button
              variant="secondary"
              size="small"
              className="journalit-setup-secondary-action-button"
              onClick={handleAddRule}
            >
              <Plus size={14} />
              {t('setups.view.detail.rules.add')}
            </Button>
            <div className="journalit-modal-actions">
              <Button
                variant="secondary"
                onClick={requestClose}
                disabled={saving}
                className="journalit-modal-actions__cancel cancel-button"
              >
                {t('button.cancel')}
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  void handleSave();
                }}
                disabled={saving}
                className="journalit-modal-actions__primary accent-button"
              >
                {t('button.save')}
              </Button>
            </div>
          </footer>
        </DrawerFooter>
      </div>
    </DrawerBody>
  );
};

SetupRulesEditor.displayName = 'SetupRulesEditor';

export function openSetupRulesDrawer(
  plugin: JournalitPlugin,
  setup: Setup
): void {
  new FormDrawer({
    plugin,
    key: `setup-rules:${setup.id}`,
    title: t('setups.view.detail.rules.edit'),
    panelClassName: 'journalit-setups-rules-drawer',
    unsavedChangesMessage: [{ text: t('form.modal.unsaved-changes.body2') }],
    render: (controls) => (
      <SetupRulesEditor
        plugin={plugin}
        setup={setup}
        requestClose={controls.requestClose}
        closeDrawer={controls.closeWithoutConfirm}
        closeHandle={controls.closeHandle}
      />
    ),
  }).open();
}

function createSetupRuleId(): string {
  return `rule_${Math.random().toString(36).slice(2, 10)}`;
}

function createSetupRuleGroupId(): string {
  return `group_${Math.random().toString(36).slice(2, 10)}`;
}

type PlaybookRuleTemplateGroup = {
  id: string;
  labelKey: TranslationKey;
  ruleKey: TranslationKey;
  category: SetupRuleCategory;
  Icon: ObsidianIconComponent;
};

const PLAYBOOK_RULE_TEMPLATE_GROUPS: PlaybookRuleTemplateGroup[] = [
  {
    id: 'group_best_conditions',
    labelKey: 'setups.view.detail.rules.template.best-conditions',
    ruleKey: 'setups.view.detail.rules.template.rule.best-conditions',
    category: 'context',
    Icon: Globe,
  },
  {
    id: 'group_entry_criteria',
    labelKey: 'setups.view.detail.rules.template.entry-criteria',
    ruleKey: 'setups.view.detail.rules.template.rule.entry-criteria',
    category: 'entry',
    Icon: ClipboardCheck,
  },
  {
    id: 'group_invalidation',
    labelKey: 'setups.view.detail.rules.template.invalidation',
    ruleKey: 'setups.view.detail.rules.template.rule.invalidation',
    category: 'invalidation',
    Icon: Shield,
  },
  {
    id: 'group_risk_management',
    labelKey: 'setups.view.detail.rules.template.risk-management',
    ruleKey: 'setups.view.detail.rules.template.rule.risk-management',
    category: 'risk',
    Icon: BookOpen,
  },
  {
    id: 'group_avoid_when',
    labelKey: 'setups.view.detail.rules.template.avoid-when',
    ruleKey: 'setups.view.detail.rules.template.rule.avoid-when',
    category: 'invalidation',
    Icon: Ban,
  },
  {
    id: 'group_common_mistakes',
    labelKey: 'setups.view.detail.rules.template.common-mistakes',
    ruleKey: 'setups.view.detail.rules.template.rule.common-mistakes',
    category: 'psychology',
    Icon: AlertTriangle,
  },
];

function getDefaultPlaybookRuleGroupPreview(): Array<{
  Icon: ObsidianIconComponent;
  label: string;
}> {
  return PLAYBOOK_RULE_TEMPLATE_GROUPS.map((group) => ({
    Icon: group.Icon,
    label: t(group.labelKey),
  }));
}

function createDefaultPlaybookRuleTemplate(): {
  ruleGroups: SetupRuleGroup[];
  rules: SetupRule[];
} {
  return {
    ruleGroups: PLAYBOOK_RULE_TEMPLATE_GROUPS.map((group, index) => ({
      id: group.id,
      name: t(group.labelKey),
      order: index,
    })),
    rules: PLAYBOOK_RULE_TEMPLATE_GROUPS.map((group, index) => ({
      id: createSetupRuleId(),
      label: t(group.ruleKey),
      category: group.category,
      groupId: group.id,
      required: true,
      order: index,
    })),
  };
}
