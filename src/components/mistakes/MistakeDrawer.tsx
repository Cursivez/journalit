import React, { useCallback, useMemo, useRef, useState, type Ref } from 'react';
import { TFile } from 'obsidian';
import { notify, notifyError } from '../../utils/notify';

import type JournalitPlugin from '../../main';
import type {
  Mistake,
  MistakeData,
  MistakeStatus,
} from '../../services/mistake/types';
import { OptionType } from '../../services/options/CustomOptionsService';
import {
  isMistakeStatus,
  MISTAKE_NAME_MAX_LENGTH,
} from '../../services/mistake/validation';
import { t } from '../../lang/helpers';
import {
  DEFAULT_SETUP_PICKER_COLOR,
  type LabelColor,
} from '../../types/labelColor';
import { deduplicateOptions } from '../../utils/stringNormalization';
import { showConfirmationModal } from '../shared/ConfirmationModal';
import { LabelColorPicker } from '../shared/LabelColorPicker';
import { NoteFilePicker } from '../shared/NoteFilePicker';
import { ComboBox } from '../core/ComboBox';
import { DropdownSelect } from '../shared/DropdownSelect';
import {
  FormDrawer,
  useFormDrawerCloseState,
  type FormDrawerCloseHandle,
} from '../shared/drawer/FormDrawer';
import { DrawerBody, DrawerFooter } from '../shared/drawer/Drawer';
import { Button } from '../ui/Button';
import { Input } from '../core/Input';
import { AlertTriangle, Trash2 } from '../shared/icons/ObsidianIcon';

interface MistakeFormState {
  name: string;
  status: MistakeStatus;
  color: LabelColor | null;
  tags: string[];
  linkedNotes: string[];
}

const LinkedNotesField: React.FC<{
  plugin: JournalitPlugin;
  linkedNotes: string[];
  ownPath: string | undefined;
  disabled: boolean;
  onChange: (linkedNotes: string[]) => void;
}> = ({ plugin, linkedNotes, ownPath, disabled, onChange }) => {
  const [showNotePicker, setShowNotePicker] = useState(false);
  const markdownFiles = useMemo(() => {
    const linked = new Set(linkedNotes);
    return plugin.app.vault
      .getMarkdownFiles()
      .filter((file) => !linked.has(file.path) && file.path !== ownPath);
  }, [linkedNotes, ownPath, plugin.app.vault]);

  return (
    <div className="journalit-mistake-form__field">
      <span>{t('mistakes.create.field.linked-notes')}</span>
      <p className="journalit-entity-muted">
        {t('mistakes.create.field.linked-notes-desc')}
      </p>
      {linkedNotes.length > 0 ? (
        <ul className="journalit-mistake-form__notes">
          {linkedNotes.map((path) => (
            <li key={path}>
              <span>{path}</span>
              <Button
                variant="secondary"
                size="small"
                disabled={disabled}
                aria-label={t('mistakes.create.linked-notes.remove')}
                onClick={() =>
                  onChange(linkedNotes.filter((note) => note !== path))
                }
              >
                <Trash2 size={14} aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      ) : null}
      {showNotePicker ? (
        <NoteFilePicker
          files={markdownFiles}
          title={t('mistakes.create.linked-notes.picker-title')}
          emptyMessage={t('mistakes.create.linked-notes.no-notes')}
          onSelectFile={(file: TFile) => {
            onChange([...linkedNotes, file.path]);
            setShowNotePicker(false);
          }}
          onCancel={() => setShowNotePicker(false)}
        />
      ) : (
        <Button
          variant="secondary"
          size="small"
          className="journalit-mistake-form__link-note"
          disabled={disabled}
          onClick={() => setShowNotePicker(true)}
        >
          {t('mistakes.create.linked-notes.add')}
        </Button>
      )}
    </div>
  );
};

const MistakeFormContent: React.FC<{
  plugin: JournalitPlugin;
  mistake?: Mistake;
  onSave: (mistake: Mistake) => void;
  onDelete?: (mistake: Mistake) => void;
  onClose: () => void;
  onRequestClose: () => void;
  closeHandle: Ref<FormDrawerCloseHandle>;
}> = ({
  plugin,
  mistake,
  onSave,
  onDelete,
  onClose,
  onRequestClose,
  closeHandle,
}) => {
  const [initialForm] = useState<MistakeFormState>(() => ({
    name: mistake?.name ?? '',
    status: mistake?.status ?? 'active',
    color: mistake?.color ?? null,
    tags: mistake?.tags ?? [],
    linkedNotes: mistake?.linkedNotes ?? [],
  }));
  const [form, setForm] = useState<MistakeFormState>(initialForm);
  const [isSaving, setIsSaving] = useState(false);
  const hasUnsavedInput = useCallback(
    () => JSON.stringify(form) !== JSON.stringify(initialForm),
    [form, initialForm]
  );
  useFormDrawerCloseState(closeHandle, isSaving, hasUnsavedInput);
  const [formError, setFormError] = useState<string | null>(null);
  const tagOptions = plugin.optionsService.getOptions(OptionType.TAG);
  const update = <K extends keyof MistakeFormState>(
    key: K,
    value: MistakeFormState[K]
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
    setFormError(null);
  };

  const pendingTagSavesRef = useRef<Set<Promise<boolean>>>(new Set());
  const saveTag = useCallback(
    (tag: string): Promise<boolean> => {
      const operation = (async () => {
        try {
          await plugin.optionsService.addOption(OptionType.TAG, tag);
          return true;
        } catch (error) {
          console.error(
            '[Journalit] Failed to save mistake tag option:',
            error
          );
          setForm((current) => ({
            ...current,
            tags: current.tags.filter((existing) => existing !== tag),
          }));
          notifyError(t('mistakes.create.error.tag-save-failed'), error);
          return false;
        }
      })();
      pendingTagSavesRef.current.add(operation);
      void operation.finally(() =>
        pendingTagSavesRef.current.delete(operation)
      );
      return operation;
    },
    [plugin.optionsService]
  );

  const save = async () => {
    const name = form.name.trim();
    if (!name) {
      setFormError(t('mistakes.create.error.name-required'));
      return;
    }
    setIsSaving(true);
    setFormError(null);
    try {
      const tagSaves = await Promise.all(pendingTagSavesRef.current);
      if (tagSaves.includes(false)) {
        setFormError(t('mistakes.create.error.tag-save-failed'));
        return;
      }
      const data: MistakeData = {
        name,
        status: form.status,
        color: form.color,
        tags: form.tags,
        linkedNotes: form.linkedNotes,
      };
      const mistakeService = await plugin.serviceManager.getMistakeService();
      const saved = mistake
        ? await mistakeService.updateMistake(mistake.id, data)
        : await mistakeService.createMistake(data);
      notify(
        t(mistake ? 'mistakes.edit.success' : 'mistakes.create.success', {
          name: saved.name,
        })
      );
      onSave(saved);
      onClose();
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : t('mistakes.create.error.save')
      );
    } finally {
      setIsSaving(false);
    }
  };

  const remove = async () => {
    if (!mistake) return;
    const confirmed = await showConfirmationModal(plugin.app, {
      title: t('mistakes.edit.delete.title'),
      message: t('mistakes.edit.delete.message', { name: mistake.name }),
      confirmLabel: t('mistakes.edit.delete.confirm'),
      cancelLabel: t('button.cancel'),
      destructive: true,
    });
    if (!confirmed) return;
    setIsSaving(true);
    try {
      const mistakeService = await plugin.serviceManager.getMistakeService();
      await mistakeService.deleteMistake(mistake.id);
      notify(t('mistakes.edit.delete.success', { name: mistake.name }));
      onDelete?.(mistake);
      onClose();
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : t('mistakes.edit.delete.error')
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DrawerBody>
      <div className="journalit-mistake-form">
        {formError ? (
          <div className="journalit-mistake-form__error" role="alert">
            <AlertTriangle size={16} />
            <span>{formError}</span>
          </div>
        ) : null}

        <div className="journalit-mistake-form__row">
          <label className="journalit-mistake-form__field">
            <span>{t('mistakes.create.field.name')}</span>
            <Input
              variant="modal"
              value={form.name}
              placeholder={t('mistakes.create.placeholder.name')}
              maxLength={MISTAKE_NAME_MAX_LENGTH}
              disabled={isSaving}
              onChange={(name) => update('name', name)}
            />
          </label>
          <div className="journalit-mistake-form__field journalit-mistake-form__field--status">
            <span>{t('mistakes.create.field.status')}</span>
            <DropdownSelect
              ariaLabel={t('mistakes.create.field.status')}
              value={form.status}
              options={[
                { value: 'active', label: t('mistakes.view.status.active') },
                {
                  value: 'archived',
                  label: t('mistakes.view.status.archived'),
                },
              ]}
              disabled={isSaving}
              onChange={(status) => {
                if (isMistakeStatus(status)) update('status', status);
              }}
            />
          </div>
          <div className="journalit-mistake-form__field journalit-mistake-form__field--color">
            <span>{t('mistakes.create.field.color')}</span>
            <LabelColorPicker
              value={form.color}
              onChange={(color) => update('color', color)}
              fallbackColor={DEFAULT_SETUP_PICKER_COLOR}
              showLabel={false}
              disabled={isSaving}
            />
          </div>
        </div>

        <div className="journalit-mistake-form__field">
          <ComboBox
            label={t('mistakes.create.field.tags')}
            options={tagOptions}
            value={form.tags}
            onChange={(value) =>
              update(
                'tags',
                deduplicateOptions(Array.isArray(value) ? value : [value])
              )
            }
            placeholder={t('mistakes.create.placeholder.tags')}
            allowCreate
            isMulti
            onSaveOption={async (tag) => {
              await saveTag(tag);
            }}
            portalDropdown
            disabled={isSaving}
          />
        </div>

        <LinkedNotesField
          plugin={plugin}
          linkedNotes={form.linkedNotes}
          ownPath={mistake?.filePath}
          disabled={isSaving}
          onChange={(linkedNotes) => update('linkedNotes', linkedNotes)}
        />

        <DrawerFooter>
          <div className="journalit-modal-actions journalit-mistake-form__actions">
            {mistake ? (
              <Button
                variant="danger"
                disabled={isSaving}
                onClick={() => void remove()}
                className="journalit-mistake-form__delete"
              >
                {t('mistakes.edit.delete.button')}
              </Button>
            ) : null}
            <Button
              variant="secondary"
              disabled={isSaving}
              onClick={onRequestClose}
              className="journalit-modal-actions__cancel"
            >
              {t('button.cancel')}
            </Button>
            <Button
              variant="primary"
              disabled={isSaving}
              onClick={() => void save()}
              className="journalit-modal-actions__primary"
            >
              {mistake
                ? t('mistakes.edit.button.save')
                : t('mistakes.create.button.create')}
            </Button>
          </div>
        </DrawerFooter>
      </div>
    </DrawerBody>
  );
};

MistakeFormContent.displayName = 'MistakeFormContent';

function openMistakeDrawer(
  plugin: JournalitPlugin,
  onSave: (mistake: Mistake) => void,
  mistake?: Mistake,
  onDelete?: (mistake: Mistake) => void
): void {
  new FormDrawer({
    plugin,
    key: mistake ? `edit-mistake:${mistake.id}` : 'create-mistake',
    title: mistake ? t('mistakes.edit.title') : t('mistakes.create.title'),
    panelClassName: 'journalit-mistake-drawer',
    unsavedChangesMessage: [{ text: t('form.modal.unsaved-changes.body2') }],
    render: (controls) => (
      <MistakeFormContent
        plugin={plugin}
        mistake={mistake}
        onSave={onSave}
        onDelete={onDelete}
        onClose={controls.closeWithoutConfirm}
        onRequestClose={controls.requestClose}
        closeHandle={controls.closeHandle}
      />
    ),
  }).open();
}

export function openCreateMistakeDrawer(
  plugin: JournalitPlugin,
  onSave: (mistake: Mistake) => void
): void {
  openMistakeDrawer(plugin, onSave);
}

export function openEditMistakeDrawer(
  plugin: JournalitPlugin,
  mistake: Mistake,
  onSave: (mistake: Mistake) => void,
  onDelete?: (mistake: Mistake) => void
): void {
  openMistakeDrawer(plugin, onSave, mistake, onDelete);
}
