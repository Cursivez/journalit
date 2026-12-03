import React from 'react';
import { t } from '../../lang/helpers';
import type { TradeNoteBodySection } from '../../types/reviewV2';
import { generateUUID } from '../../utils/uuid';
import { ReorderControls } from '../shared/ReorderControls';
import { Plus, X } from '../shared/icons/ObsidianIcon';
import { DropdownSelect } from '../shared/DropdownSelect';
import { Button } from '../ui/Button';
import { Input } from '../core/Input';
import { TextArea } from '../core/TextArea';
import { IconButton } from '../ui/IconButton';

const HEADER_LEVELS = [1, 2, 3, 4, 5, 6];

interface TradeNoteSectionsPanelProps {
  canEdit: boolean;
  sections: TradeNoteBodySection[];
  onChange: (sections: TradeNoteBodySection[]) => void;
}

function getSectionLabel(section: TradeNoteBodySection): string {
  return section.type === 'header'
    ? section.text.trim() || t('widget.markdown-header.name')
    : t('widget.markdown-zone.name');
}

export const TradeNoteSectionsPanel: React.FC<TradeNoteSectionsPanelProps> = ({
  canEdit,
  sections,
  onChange,
}) => {
  const update = (index: number, next: TradeNoteBodySection) =>
    onChange(sections.map((section, i) => (i === index ? next : section)));

  const move = (index: number, direction: -1 | 1) => {
    const next = [...sections];
    const [item] = next.splice(index, 1);
    next.splice(index + direction, 0, item);
    onChange(next);
  };

  const remove = (index: number) =>
    onChange(sections.filter((_, i) => i !== index));

  const add = (type: TradeNoteBodySection['type']) =>
    onChange([
      ...sections,
      type === 'header'
        ? { id: generateUUID(), type, level: 2, text: '' }
        : { id: generateUUID(), type, text: '' },
    ]);

  return (
    <div className="template-editor-panel">
      <h3 className="template-editor-section-title template-editor-section-title--compact">
        {t('template.editor.note-sections')}
      </h3>
      <div className="template-section-row__description template-trade-note-sections__description">
        {t('template.editor.note-sections-desc')}
      </div>

      {sections.length > 0 && (
        <div className="template-trade-note-sections">
          {sections.map((section, index) => (
            <div key={section.id} className="template-trade-note-section">
              {section.type === 'header' ? (
                <div className="template-trade-note-section__fields">
                  <DropdownSelect
                    ariaLabel={t('widget.markdown-header.name')}
                    width="content"
                    value={String(section.level)}
                    options={HEADER_LEVELS.map((level) => ({
                      value: String(level),
                      label: `H${level}`,
                    }))}
                    disabled={!canEdit}
                    onChange={(nextValue) =>
                      update(index, {
                        ...section,
                        level: Number(nextValue),
                      })
                    }
                  />
                  <Input
                    type="text"
                    size="sm"
                    value={section.text}
                    disabled={!canEdit}
                    onChange={(text) => update(index, { ...section, text })}
                    aria-label={t(
                      'templateEditor.widget.header-text-placeholder'
                    )}
                    placeholder={t(
                      'templateEditor.widget.header-text-placeholder'
                    )}
                    containerClassName="template-trade-note-section__input"
                  />
                </div>
              ) : (
                <div className="template-trade-note-section__fields">
                  <TextArea
                    value={section.text}
                    disabled={!canEdit}
                    onChange={(text) => update(index, { ...section, text })}
                    aria-label={t(
                      'templateEditor.widget.markdown-zone-text-label'
                    )}
                    placeholder={t(
                      'template.editor.note-sections-zone-placeholder'
                    )}
                    containerClassName="template-trade-note-section__input"
                    className="template-widget-config-textarea"
                    rows={3}
                  />
                </div>
              )}
              <div className="template-trade-note-section__actions">
                <ReorderControls
                  label={getSectionLabel(section)}
                  canMoveUp={canEdit && index > 0}
                  canMoveDown={canEdit && index < sections.length - 1}
                  onMoveUp={() => move(index, -1)}
                  onMoveDown={() => move(index, 1)}
                  buttonClassName="template-section-move-button"
                />
                <IconButton
                  className="template-section-action template-section-remove"
                  ariaLabel={`${t('button.remove')}: ${getSectionLabel(section)}`}
                  disabled={!canEdit}
                  onClick={() => remove(index)}
                >
                  <X size={12} aria-hidden="true" />
                </IconButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {canEdit && (
        <div className="template-trade-note-sections__add">
          <Button
            variant="secondary"
            size="small"
            className="template-action-button template-action-button--neutral template-action-button--compact"
            onClick={() => add('header')}
          >
            <Plus size={13} aria-hidden="true" />
            {t('widget.markdown-header.name')}
          </Button>
          <Button
            variant="secondary"
            size="small"
            className="template-action-button template-action-button--neutral template-action-button--compact"
            onClick={() => add('zone')}
          >
            <Plus size={13} aria-hidden="true" />
            {t('widget.markdown-zone.name')}
          </Button>
        </div>
      )}
    </div>
  );
};
