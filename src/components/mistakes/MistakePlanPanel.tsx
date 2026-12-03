import React, { useState } from 'react';
import { notifyError } from '../../utils/notify';

import type JournalitPlugin from '../../main';
import type { Mistake, MistakePlanItem } from '../../services/mistake/types';
import { t } from '../../lang/helpers';
import type { TranslationKey } from '../../lang/locale/en';
import { EntityIconButton } from '../shared/entity/EntityIconButton';
import {
  ClipboardCheck,
  Edit,
  Pause,
  Pencil,
  Plus,
  Trash2,
  type ObsidianIconComponent,
} from '../shared/icons/ObsidianIcon';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import Checkbox from '../ui/Checkbox';
import { Input } from '../core/Input';

const PLAN_EXAMPLES: ReadonlyArray<{
  Icon: ObsidianIconComponent;
  labelKey: TranslationKey;
}> = [
  { Icon: Pause, labelKey: 'mistakes.view.plan.example.pause' },
  { Icon: ClipboardCheck, labelKey: 'mistakes.view.plan.example.check' },
  { Icon: Pencil, labelKey: 'mistakes.view.plan.example.note' },
];

interface MistakePlanPanelProps {
  plugin: JournalitPlugin;
  mistake: Mistake;
  initialEditing?: boolean;
}

export const MistakePlanPanel: React.FC<MistakePlanPanelProps> = ({
  plugin,
  mistake,
  initialEditing = false,
}) => {
  const [isEditing, setIsEditing] = useState(initialEditing);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const done = mistake.planItems.filter((item) => item.done).length;

  const toggle = async (item: MistakePlanItem) => {
    setPendingId(item.id);
    try {
      const mistakeService = await plugin.serviceManager.getMistakeService();
      await mistakeService.setPlanItemDone(mistake.id, item.id, !item.done);
    } catch (error) {
      console.error('[Journalit] Failed to update recovery plan:', error);
      notifyError(t('mistakes.view.plan.error.save'), error);
    } finally {
      setPendingId(null);
    }
  };

  if (isEditing) {
    return (
      <MistakePlanEditor
        plugin={plugin}
        mistake={mistake}
        onClose={() => setIsEditing(false)}
        onSaved={() => setIsEditing(false)}
      />
    );
  }

  return (
    <section className="journalit-mistakes-plan">
      <header className="journalit-mistakes-plan__header">
        <h2>{t('mistakes.view.plan.title')}</h2>
        <span className="journalit-mistakes-plan__count">
          {mistake.planItems.length > 0
            ? t('mistakes.view.plan.progress', {
                done: String(done),
                total: String(mistake.planItems.length),
              })
            : null}
        </span>
        {mistake.planItems.length > 0 ? (
          <IconButton
            className="journalit-entity-icon-button journalit-entity-detail-action-icon"
            onClick={() => setIsEditing(true)}
            ariaLabel={t('mistakes.view.plan.edit')}
          >
            <Edit size={15} />
          </IconButton>
        ) : null}
      </header>
      {mistake.planItems.length === 0 ? (
        <div className="journalit-mistakes-plan__empty">
          <h3>{t('mistakes.view.plan.empty.title')}</h3>
          <div className="journalit-mistakes-plan__examples" aria-hidden="true">
            {PLAN_EXAMPLES.map(({ Icon, labelKey }) => (
              <span key={labelKey}>
                <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
                {t(labelKey)}
              </span>
            ))}
          </div>
          <Button
            variant="primary"
            size="small"
            onClick={() => setIsEditing(true)}
          >
            <Plus size={15} strokeWidth={1.9} aria-hidden="true" />
            {t('mistakes.view.plan.empty.action')}
          </Button>
        </div>
      ) : (
        <ul className="journalit-mistakes-plan__list">
          {mistake.planItems.map((item) => (
            <li key={item.id}>
              <Checkbox
                className="journalit-mistakes-plan__item"
                checked={item.done}
                disabled={pendingId !== null}
                onChange={() => void toggle(item)}
                label={
                  <span
                    className={
                      item.done
                        ? 'journalit-mistakes-plan__label journalit-mistakes-plan__label--done'
                        : 'journalit-mistakes-plan__label'
                    }
                  >
                    {item.label}
                  </span>
                }
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

MistakePlanPanel.displayName = 'MistakePlanPanel';

interface PlanDraft {
  key: number;
  label: string;
}

let nextDraftKey = 0;
const planDraft = (label: string): PlanDraft => ({
  key: nextDraftKey++,
  label,
});

const MistakePlanEditor: React.FC<{
  plugin: JournalitPlugin;
  mistake: Mistake;
  onClose: () => void;
  onSaved: () => void;
}> = ({ plugin, mistake, onClose, onSaved }) => {
  const [drafts, setDrafts] = useState<PlanDraft[]>(() =>
    mistake.planItems.length > 0
      ? mistake.planItems.map((item) => planDraft(item.label))
      : [planDraft('')]
  );
  const [isSaving, setIsSaving] = useState(false);

  const save = async () => {
    setIsSaving(true);
    try {
      const doneByLabel = new Map(
        mistake.planItems.map((item) => [item.label, item.done])
      );
      const planItems: MistakePlanItem[] = [];
      for (const draft of drafts) {
        const label = draft.label.trim();
        if (!label) continue;
        planItems.push({
          id: `plan_${planItems.length}`,
          label,
          done: doneByLabel.get(label) ?? false,
          order: planItems.length,
        });
      }
      const mistakeService = await plugin.serviceManager.getMistakeService();
      await mistakeService.updateMistake(mistake.id, { planItems });
      onSaved();
    } catch (error) {
      console.error('[Journalit] Failed to save recovery plan:', error);
      notifyError(t('mistakes.view.plan.error.save'), error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="journalit-mistakes-plan journalit-mistakes-plan--editing">
      <header className="journalit-mistakes-plan__header">
        <h2>{t('mistakes.view.plan.title')}</h2>
      </header>
      <p className="journalit-entity-muted">{t('mistakes.view.plan.hint')}</p>
      <ul className="journalit-mistakes-plan__editor">
        {drafts.map((draft) => (
          <li key={draft.key} className="journalit-mistakes-plan__editor-row">
            <Input
              containerClassName="journalit-mistakes-plan__editor-input"
              value={draft.label}
              placeholder={t('mistakes.view.plan.placeholder')}
              disabled={isSaving}
              onChange={(label) =>
                setDrafts((current) =>
                  current.map((item) =>
                    item.key === draft.key ? { key: item.key, label } : item
                  )
                )
              }
            />
            <EntityIconButton
              ariaLabel={t('mistakes.view.plan.remove')}
              disabled={isSaving}
              onClick={() =>
                setDrafts((current) =>
                  current.filter((item) => item.key !== draft.key)
                )
              }
            >
              <Trash2 size={14} />
            </EntityIconButton>
          </li>
        ))}
      </ul>
      <div className="journalit-mistakes-plan__editor-actions">
        <Button
          variant="secondary"
          size="small"
          className="journalit-mistakes-plan__add"
          disabled={isSaving}
          onClick={() => setDrafts((current) => [...current, planDraft('')])}
        >
          <Plus size={14} aria-hidden="true" /> {t('mistakes.view.plan.add')}
        </Button>
        <Button
          variant="secondary"
          size="small"
          disabled={isSaving}
          onClick={onClose}
        >
          {t('button.cancel')}
        </Button>
        <Button
          variant="primary"
          size="small"
          disabled={isSaving}
          onClick={() => void save()}
        >
          {t('button.save')}
        </Button>
      </div>
    </section>
  );
};
