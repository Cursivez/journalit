import React, { useCallback, useMemo, useRef, useState, type Ref } from 'react';
import { App, TFile } from 'obsidian';

import type JournalitPlugin from '../../main';
import type { Setup, SetupData, SetupStatus } from '../../services/setup/types';
import { normalizePreferredSessionIds } from '../../services/setup/sessionPreferences';
import {
  dedupeSetupLinkedNotePaths,
  hasSetupLinkedNotePath,
  normalizeSetupLinkedNotePath,
} from '../../services/setup/linkedNotePaths';
import { t } from '../../lang/helpers';
import { useEventBus } from '../../hooks/useEventBus';
import { showConfirmationModal } from '../shared/ConfirmationModal';

import { AlertTriangle, Info, Trash } from '../shared/icons/ObsidianIcon';
import { NoteFilePicker } from '../shared/NoteFilePicker';
import { Button } from '../ui/Button';
import { LabelColorPicker } from '../shared/LabelColorPicker';
import { ComboBox } from '../core/ComboBox';
import { Input } from '../core/Input';
import { Tooltip } from '../shared/Tooltip';

import { OptionType } from '../../services/options/CustomOptionsService';
import {
  DEFAULT_SETUP_PICKER_COLOR,
  type LabelColor,
} from '../../types/labelColor';
import {
  deduplicateOptions,
  normalizedEquals,
  normalizeOptionKey,
} from '../../utils/stringNormalization';
import {
  FormDrawer,
  useFormDrawerCloseState,
  type FormDrawerCloseHandle,
} from '../shared/drawer/FormDrawer';
import { DrawerBody, DrawerFooter } from '../shared/drawer/Drawer';
import { DropdownSelect } from '../shared/DropdownSelect';
import { notify, notifyError } from '../../utils/notify';

type CreateSetupFormState = {
  name: string;
  status: SetupStatus;
  direction: '' | 'long' | 'short' | 'both';
  preferredSessions: string[];
  preferredTimeframes: string[];
  preferredTickers: string[];
  tags: string[];
  color?: LabelColor | null;
  linkedNotes: string[];
};

type CreateSetupModalState = {
  form: CreateSetupFormState;
  showNotePicker: boolean;
  isSaving: boolean;
  formError: string | null;
  confirmRename: boolean;
};

function parseCreateSetupStatus(value: string): SetupStatus {
  if (value === 'testing' || value === 'active' || value === 'archived') {
    return value;
  }
  return 'active';
}

function parseCreateSetupDirection(
  value: string
): CreateSetupFormState['direction'] {
  if (
    value === '' ||
    value === 'long' ||
    value === 'short' ||
    value === 'both'
  ) {
    return value;
  }
  return '';
}

function mergeSetupProfileOptions(
  availableOptions: string[],
  selectedOptions: string[]
): string[] {
  return [...new Set([...availableOptions, ...selectedOptions])];
}

function removeFailedSetupTag(tags: string[], failedTag: string): string[] {
  return tags.filter((tag) => !normalizedEquals(tag, failedTag));
}

function normalizeSetupTagSelection(value: string | string[]): string[] {
  return Array.isArray(value) ? deduplicateOptions(value) : [];
}

async function waitForSetupTagPersistence(
  tags: string[],
  pendingSaves: Set<Promise<void>>,
  failedTagKeys: Set<string>
): Promise<boolean> {
  await Promise.all(Array.from(pendingSaves));
  return !tags.some((tag) => failedTagKeys.has(normalizeOptionKey(tag)));
}

function useSetupTagPersistence(
  plugin: JournalitPlugin,
  setModalState: React.Dispatch<React.SetStateAction<CreateSetupModalState>>
) {
  const pendingSavesRef = useRef<Set<Promise<void>>>(new Set());
  const failedTagKeysRef = useRef<Set<string>>(new Set());

  const saveTag = useCallback(
    (tag: string): Promise<void> => {
      const tagKey = normalizeOptionKey(tag);
      let operation!: Promise<void>;
      operation = (async () => {
        try {
          await plugin.optionsService.addOption(OptionType.TAG, tag);
          failedTagKeysRef.current.delete(tagKey);
        } catch (error) {
          failedTagKeysRef.current.add(tagKey);
          setModalState((current) => ({
            ...current,
            form: {
              ...current.form,
              tags: removeFailedSetupTag(current.form.tags, tag),
            },
          }));
          console.error('Failed to save setup tag option:', error);
          notifyError(t('setups.create.error.tag-save-failed'));
        } finally {
          pendingSavesRef.current.delete(operation);
        }
      })();
      pendingSavesRef.current.add(operation);
      return operation;
    },
    [plugin.optionsService, setModalState]
  );

  const canPersistTags = useCallback(
    (tags: string[]) =>
      waitForSetupTagPersistence(
        tags,
        pendingSavesRef.current,
        failedTagKeysRef.current
      ),
    []
  );

  return { canPersistTags, saveTag };
}

const DEFAULT_SETUP_TIMEFRAME_OPTIONS = [
  '1m',
  '5m',
  '15m',
  '30m',
  '1h',
  '4h',
  '1D',
];

function CreateSetupErrorMessage({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="create-setup-error">
      <AlertTriangle size={16} />
      <div className="create-setup-error-content">
        <div className="create-setup-error-title">{t('common.error')}</div>
        <div className="create-setup-error-message">{message}</div>
      </div>
    </div>
  );
}

function CreateSetupWarning({
  title = t('common.warning'),
  message,
}: {
  title?: string;
  message: string;
}) {
  return (
    <div className="create-setup-warning">
      <AlertTriangle size={16} />
      <div className="create-setup-warning-content">
        <div className="create-setup-warning-title">{title}</div>
        <div className="create-setup-warning-message">{message}</div>
      </div>
    </div>
  );
}

function CreateSetupRenameWarning({ message }: { message: string }) {
  return (
    <CreateSetupWarning
      title={t('setups.edit.rename-warning.title')}
      message={message}
    />
  );
}

interface CreateSetupLinkedNotesFieldProps {
  linkedNotes: string[];
  files: TFile[];
  showNotePicker: boolean;
  isSaving: boolean;
  onShowNotePicker: () => void;
  onHideNotePicker: () => void;
  onAddLinkedNote: (file: TFile) => void;
  onRemoveLinkedNote: (path: string) => void;
}

function CreateSetupLinkedNotesField({
  linkedNotes,
  files,
  showNotePicker,
  isSaving,
  onShowNotePicker,
  onHideNotePicker,
  onAddLinkedNote,
  onRemoveLinkedNote,
}: CreateSetupLinkedNotesFieldProps) {
  return (
    <div className="setting-item">
      <div className="setting-item-info">
        <div className="setting-item-name">
          {t('setups.create.field.linked-notes')}
        </div>
        <div className="setting-item-description">
          {t('setups.create.field.linked-notes-desc')}
        </div>
      </div>
      <div className="create-setup-linked-notes">
        {linkedNotes.length === 0 && !showNotePicker ? (
          <div className="create-setup-linked-notes__empty">
            {t('setups.create.linked-notes.empty')}
          </div>
        ) : (
          <div className="create-setup-linked-notes__list">
            {linkedNotes.map((path) => (
              <div key={path} className="create-setup-linked-notes__item">
                <span className="create-setup-linked-notes__path">{path}</span>
                <Button
                  variant="secondary"
                  size="small"
                  onClick={() => onRemoveLinkedNote(path)}
                  disabled={isSaving}
                  aria-label={t('setups.create.linked-notes.remove')}
                  className="custom-fields-option-delete-button"
                >
                  <Trash size={14} aria-hidden="true" />
                </Button>
              </div>
            ))}
          </div>
        )}
        {!showNotePicker ? (
          <Button
            variant="secondary"
            size="small"
            className="journalit-setup-secondary-action-button"
            onClick={onShowNotePicker}
            disabled={isSaving}
          >
            {t('setups.create.linked-notes.add')}
          </Button>
        ) : null}
      </div>
      {showNotePicker ? (
        <div className="create-setup-note-picker">
          <NoteFilePicker
            files={files}
            title={t('setups.create.linked-notes.picker-title')}
            searchPlaceholder={t('setups.create.linked-notes.search')}
            emptyMessage={t('setups.create.linked-notes.no-notes')}
            onSelectFile={onAddLinkedNote}
            onCancel={onHideNotePicker}
          />
        </div>
      ) : null}
    </div>
  );
}

function showDeleteSetupConfirmation(
  app: App,
  setupName: string
): Promise<boolean> {
  return showConfirmationModal(app, {
    title: t('setups.edit.delete.title'),
    message: [
      {
        text: t('setups.edit.delete.warning', { name: setupName }),
        destructive: true,
      },
    ],
    confirmLabel: t('setups.edit.delete.confirm'),
    cancelLabel: t('button.cancel'),
    destructive: true,
  });
}

const CreateSetupModalContent: React.FC<{
  plugin: JournalitPlugin;
  setup?: Setup;
  onSave: (setup: Setup) => void;
  onDelete?: (setup: Setup) => void;
  onModalClose: () => void;
  onRequestClose: () => void;
  closeHandle?: Ref<FormDrawerCloseHandle>;
}> = ({
  plugin,
  setup,
  onSave,
  onDelete,
  onModalClose,
  onRequestClose,
  closeHandle,
}) => {
  const isEditMode = Boolean(setup);
  const [modalState, setModalState] = useState<CreateSetupModalState>(() => ({
    form: {
      name: setup?.name ?? '',
      status: setup?.status ?? 'active',
      direction: setup?.direction ?? '',
      preferredSessions: normalizePreferredSessionIds(
        setup?.preferredSessions ?? [],
        plugin.settings.sessionMode.sessionWindows
      ),
      preferredTimeframes: setup?.preferredTimeframes ?? [],
      preferredTickers: setup?.preferredTickers ?? [],
      tags: setup?.tags ?? [],
      color: setup ? setup.color : DEFAULT_SETUP_PICKER_COLOR,
      linkedNotes: dedupeSetupLinkedNotePaths(setup?.linkedNotes ?? []),
    },
    showNotePicker: false,
    isSaving: false,
    formError: null,
    confirmRename: false,
  }));
  const { form, showNotePicker, isSaving, formError, confirmRename } =
    modalState;
  const [initialForm] = useState(() => modalState.form);
  const hasUnsavedInput = useCallback(
    () => JSON.stringify(form) !== JSON.stringify(initialForm),
    [form, initialForm]
  );
  useFormDrawerCloseState(closeHandle, isSaving, hasUnsavedInput);
  const [availableTagOptions, setAvailableTagOptions] = useState(() =>
    plugin.optionsService.getOptions(OptionType.TAG)
  );
  const { canPersistTags, saveTag } = useSetupTagPersistence(
    plugin,
    setModalState
  );

  const markdownFiles = useMemo(() => {
    const linkedNotePaths = new Set(
      form.linkedNotes.map(normalizeSetupLinkedNotePath)
    );
    return plugin.app.vault
      .getMarkdownFiles()
      .filter(
        (file) => !linkedNotePaths.has(normalizeSetupLinkedNotePath(file.path))
      );
  }, [form.linkedNotes, plugin.app.vault]);
  const preferredTickerOptions = useMemo(
    () =>
      mergeSetupProfileOptions(
        plugin.optionsService.getOptions(OptionType.INSTRUMENT),
        form.preferredTickers
      ),
    [form.preferredTickers, plugin.optionsService]
  );
  const selectableSessionWindows = useMemo(
    () =>
      plugin.settings.sessionMode.sessionWindows.filter(
        (sessionWindow) => sessionWindow.name.trim().length > 0
      ),
    [plugin.settings.sessionMode.sessionWindows]
  );
  const preferredSessionOptions = useMemo(
    () => selectableSessionWindows.map((sessionWindow) => sessionWindow.id),
    [selectableSessionWindows]
  );
  const preferredSessionNames = useMemo(
    () =>
      new Map(
        selectableSessionWindows.map((sessionWindow) => [
          sessionWindow.id,
          sessionWindow.name.trim(),
        ])
      ),
    [selectableSessionWindows]
  );
  const getPreferredSessionLabel = useCallback(
    (sessionId: string) => preferredSessionNames.get(sessionId) ?? sessionId,
    [preferredSessionNames]
  );
  const preferredTimeframeOptions = useMemo(
    () =>
      mergeSetupProfileOptions(
        DEFAULT_SETUP_TIMEFRAME_OPTIONS,
        form.preferredTimeframes
      ),
    [form.preferredTimeframes]
  );
  const tagOptions = useMemo(
    () => mergeSetupProfileOptions(availableTagOptions, form.tags),
    [availableTagOptions, form.tags]
  );
  const handleOptionsChanged = useCallback(() => {
    setAvailableTagOptions(plugin.optionsService.getOptions(OptionType.TAG));
  }, [plugin.optionsService]);

  useEventBus('options:changed', handleOptionsChanged);

  const updateForm = <K extends keyof CreateSetupFormState>(
    key: K,
    value: CreateSetupFormState[K]
  ) =>
    setModalState((current) => ({
      ...current,
      form: { ...current.form, [key]: value },
    }));

  const handleAddLinkedNote = (file: TFile) => {
    setModalState((current) => {
      if (hasSetupLinkedNotePath(current.form.linkedNotes, file.path)) {
        return current;
      }
      return {
        ...current,
        form: {
          ...current.form,
          linkedNotes: [...current.form.linkedNotes, file.path],
        },
        showNotePicker: false,
      };
    });
  };

  const handleRemoveLinkedNote = (path: string) => {
    setModalState((current) => ({
      ...current,
      form: {
        ...current.form,
        linkedNotes: current.form.linkedNotes.filter(
          (notePath) => notePath !== path
        ),
      },
    }));
  };

  const handleCreate = async () => {
    const name = form.name.trim();
    if (!name) {
      setModalState((current) => ({
        ...current,
        formError: t('setups.create.error.name-required'),
      }));
      return;
    }
    if (setup && name !== setup.name && !confirmRename) {
      setModalState((current) => ({ ...current, confirmRename: true }));
      return;
    }

    setModalState((current) => ({
      ...current,
      isSaving: true,
      formError: null,
    }));
    try {
      const tagsAreDurable = await canPersistTags(form.tags);
      if (!tagsAreDurable) {
        setModalState((current) => ({
          ...current,
          formError: t('setups.create.error.tag-save-failed'),
        }));
        return;
      }

      const setupService = await plugin.serviceManager.getSetupService();
      const input: SetupData = {
        name,
        status: form.status,
        direction: form.direction || undefined,
        preferredSessions: form.preferredSessions,
        preferredTimeframes: form.preferredTimeframes,
        preferredTickers: form.preferredTickers,
        tags: form.tags,
        color: form.color,
        linkedNotes: form.linkedNotes,
      };
      const savedSetup = setup
        ? await setupService.updateSetup(setup.id, input)
        : await setupService.createSetup(input);
      notify(
        t(isEditMode ? 'setups.edit.success' : 'setups.create.success', {
          name: savedSetup.name,
        })
      );
      onSave(savedSetup);
      onModalClose();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : t('setups.create.error.failed');
      setModalState((current) => ({ ...current, formError: message }));
      notifyError(
        t(
          isEditMode ? 'setups.edit.error.failed' : 'setups.create.error.failed'
        )
      );
    } finally {
      setModalState((current) => ({ ...current, isSaving: false }));
    }
  };

  const handleDelete = async () => {
    if (!setup) return;
    const confirmed = await showDeleteSetupConfirmation(plugin.app, setup.name);
    if (!confirmed) return;

    setModalState((current) => ({
      ...current,
      isSaving: true,
      formError: null,
    }));
    try {
      const setupService = await plugin.serviceManager.getSetupService();
      await setupService.deleteSetup(setup.id);
      notify(t('setups.edit.delete.success', { name: setup.name }));
      onDelete?.(setup);
      onModalClose();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : t('setups.edit.delete.error');
      setModalState((current) => ({ ...current, formError: message }));
      notifyError(t('setups.edit.delete.error'));
    } finally {
      setModalState((current) => ({ ...current, isSaving: false }));
    }
  };

  return (
    <DrawerBody>
      <div className="create-setup-form">
        <CreateSetupErrorMessage message={formError} />

        {confirmRename && setup ? (
          <CreateSetupRenameWarning
            message={t('setups.edit.rename-warning.message', {
              oldName: setup.name,
              newName: form.name.trim(),
            })}
          />
        ) : null}

        <CreateSetupFields
          form={form}
          isSaving={isSaving}
          preferredSessionOptions={preferredSessionOptions}
          getPreferredSessionLabel={getPreferredSessionLabel}
          preferredTimeframeOptions={preferredTimeframeOptions}
          preferredTickerOptions={preferredTickerOptions}
          tagOptions={tagOptions}
          onSaveTag={saveTag}
          onChange={updateForm}
        />

        <CreateSetupLinkedNotesField
          linkedNotes={form.linkedNotes}
          files={markdownFiles}
          showNotePicker={showNotePicker}
          isSaving={isSaving}
          onShowNotePicker={() =>
            setModalState((current) => ({ ...current, showNotePicker: true }))
          }
          onHideNotePicker={() =>
            setModalState((current) => ({ ...current, showNotePicker: false }))
          }
          onAddLinkedNote={handleAddLinkedNote}
          onRemoveLinkedNote={handleRemoveLinkedNote}
        />

        <DrawerFooter>
          <CreateSetupModalActions
            confirmRename={confirmRename}
            isEditMode={isEditMode}
            isSaving={isSaving}
            onCancel={onRequestClose}
            onDelete={() => void handleDelete()}
            onSave={() => void handleCreate()}
          />
        </DrawerFooter>
      </div>
    </DrawerBody>
  );
};

CreateSetupModalContent.displayName = 'CreateSetupModalContent';

const CreateSetupFields: React.FC<{
  form: CreateSetupFormState;
  isSaving: boolean;
  preferredSessionOptions: string[];
  getPreferredSessionLabel: (sessionId: string) => string;
  preferredTimeframeOptions: string[];
  preferredTickerOptions: string[];
  tagOptions: string[];
  onSaveTag: (tag: string) => Promise<void>;
  onChange: <K extends keyof CreateSetupFormState>(
    key: K,
    value: CreateSetupFormState[K]
  ) => void;
}> = ({
  form,
  isSaving,
  preferredSessionOptions,
  getPreferredSessionLabel,
  preferredTimeframeOptions,
  preferredTickerOptions,
  tagOptions,
  onSaveTag,
  onChange,
}) => (
  <>
    <div className="setting-item create-setup-name-row">
      <div className="setting-item-info">
        <div id="journalit-create-setup-name" className="setting-item-name">
          {t('setups.create.field.name')}
        </div>
      </div>
      <div className="setting-item-control">
        <Input
          variant="modal"
          type="text"
          containerClassName="create-setup-name-field"
          value={form.name}
          onChange={(name) => onChange('name', name)}
          placeholder={t('setups.create.placeholder.name')}
          aria-labelledby="journalit-create-setup-name"
          disabled={isSaving}
        />
      </div>
    </div>

    <div className="setting-item two-column">
      <CreateSetupStatusField
        form={form}
        isSaving={isSaving}
        onChange={onChange}
      />
      <CreateSetupDirectionField
        form={form}
        isSaving={isSaving}
        onChange={onChange}
      />
    </div>
    <div className="create-setup-color-row">
      <div className="create-setup-color-row__info">
        <div className="create-setup-color-row__label">
          {t('setups.create.field.color')}
        </div>
        <div className="create-setup-color-row__description">
          {t('setups.create.field.color-description')}
        </div>
      </div>
      <LabelColorPicker
        value={form.color}
        onChange={(color) => onChange('color', color)}
        fallbackColor={DEFAULT_SETUP_PICKER_COLOR}
        showLabel={false}
        disabled={isSaving}
      />
    </div>

    <div className="journalit-create-setup-tags-field journalit-create-setup-combobox-fields">
      <ComboBox
        label={t('setups.create.field.tags')}
        options={tagOptions}
        value={form.tags}
        onChange={(value) =>
          onChange('tags', normalizeSetupTagSelection(value))
        }
        placeholder={t('setups.create.placeholder.tags')}
        allowCreate
        isMulti
        onSaveOption={onSaveTag}
        portalDropdown
        disabled={isSaving}
      />
    </div>

    <CreateSetupProfileFields
      form={form}
      isSaving={isSaving}
      preferredSessionOptions={preferredSessionOptions}
      getPreferredSessionLabel={getPreferredSessionLabel}
      preferredTimeframeOptions={preferredTimeframeOptions}
      preferredTickerOptions={preferredTickerOptions}
      onChange={onChange}
    />
  </>
);

CreateSetupFields.displayName = 'CreateSetupFields';

const CreateSetupStatusField: React.FC<{
  form: CreateSetupFormState;
  isSaving: boolean;
  onChange: <K extends keyof CreateSetupFormState>(
    key: K,
    value: CreateSetupFormState[K]
  ) => void;
}> = ({ form, isSaving, onChange }) => (
  <div className="column">
    <div className="setting-item-info">
      <div className="setting-item-name">{t('setups.create.field.status')}</div>
    </div>
    <div className="setting-item-control">
      <DropdownSelect
        ariaLabel={t('setups.create.field.status')}
        value={form.status}
        options={[
          { value: 'active', label: t('setups.view.status.active') },
          { value: 'testing', label: t('setups.view.status.testing') },
          { value: 'archived', label: t('setups.view.status.archived') },
        ]}
        disabled={isSaving}
        onChange={(nextValue) =>
          onChange('status', parseCreateSetupStatus(nextValue))
        }
      />
    </div>
  </div>
);

const CreateSetupDirectionField: React.FC<{
  form: CreateSetupFormState;
  isSaving: boolean;
  onChange: <K extends keyof CreateSetupFormState>(
    key: K,
    value: CreateSetupFormState[K]
  ) => void;
}> = ({ form, isSaving, onChange }) => (
  <div className="column">
    <div className="setting-item-info">
      <div className="setting-item-name">
        {t('setups.create.field.direction')}
      </div>
    </div>
    <div className="setting-item-control">
      <DropdownSelect
        ariaLabel={t('setups.create.field.direction')}
        value={form.direction}
        options={[
          { value: '', label: t('setups.create.direction.any') },
          { value: 'long', label: t('setups.create.direction.long') },
          { value: 'short', label: t('setups.create.direction.short') },
          { value: 'both', label: t('setups.create.direction.both') },
        ]}
        disabled={isSaving}
        onChange={(nextValue) =>
          onChange('direction', parseCreateSetupDirection(nextValue))
        }
      />
    </div>
  </div>
);

const CreateSetupProfileFields: React.FC<{
  form: CreateSetupFormState;
  isSaving: boolean;
  preferredSessionOptions: string[];
  getPreferredSessionLabel: (sessionId: string) => string;
  preferredTimeframeOptions: string[];
  preferredTickerOptions: string[];
  onChange: <K extends keyof CreateSetupFormState>(
    key: K,
    value: CreateSetupFormState[K]
  ) => void;
}> = ({
  form,
  isSaving,
  preferredSessionOptions,
  getPreferredSessionLabel,
  preferredTimeframeOptions,
  preferredTickerOptions,
  onChange,
}) => (
  <section className="journalit-create-setup-profile">
    <h3 className="journalit-create-setup-profile__heading">
      {t('setups.create.profile.heading')}{' '}
      <span>{t('setups.create.profile.optional-label')}</span>
    </h3>

    <div className="journalit-create-setup-profile__grid journalit-create-setup-combobox-fields">
      <ComboBox
        label={t('setups.create.field.sessions')}
        labelAccessory={
          <Tooltip
            content={t('setups.create.field.preferred-sessions-tooltip')}
            delay={200}
            preferredPosition="top"
          >
            <span className="journalit-create-setup-profile__info">
              <Info size={12} aria-hidden="true" />
            </span>
          </Tooltip>
        }
        options={preferredSessionOptions}
        getOptionLabel={getPreferredSessionLabel}
        value={form.preferredSessions}
        onChange={(value) => onChange('preferredSessions', value)}
        placeholder={t('setups.create.placeholder.preferred-sessions')}
        isMulti
        portalDropdown
        disabled={isSaving}
      />
      <ComboBox
        label={t('setups.create.field.timeframes')}
        options={preferredTimeframeOptions}
        value={form.preferredTimeframes}
        onChange={(value) => onChange('preferredTimeframes', value)}
        placeholder={t('setups.create.placeholder.preferred-timeframes')}
        allowCreate
        isMulti
        portalDropdown
        disabled={isSaving}
      />
      <ComboBox
        label={t('setups.create.field.tickers')}
        options={preferredTickerOptions}
        value={form.preferredTickers}
        onChange={(value) => onChange('preferredTickers', value)}
        placeholder={t('setups.create.placeholder.preferred-tickers')}
        isMulti
        portalDropdown
        disabled={isSaving}
      />
    </div>
  </section>
);

CreateSetupProfileFields.displayName = 'CreateSetupProfileFields';

const CreateSetupModalActions: React.FC<{
  confirmRename: boolean;
  isEditMode: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onDelete: () => void;
  onSave: () => void;
}> = ({ confirmRename, isEditMode, isSaving, onCancel, onDelete, onSave }) => (
  <div className="journalit-modal-actions create-setup-buttons">
    {isEditMode ? (
      <Button
        variant="danger"
        onClick={onDelete}
        disabled={isSaving}
        className="journalit-delete-setup-button"
      >
        {t('setups.edit.delete.button')}
      </Button>
    ) : null}
    <Button
      variant="secondary"
      onClick={onCancel}
      disabled={isSaving}
      className="journalit-modal-actions__cancel cancel-button"
    >
      {t('button.cancel')}
    </Button>
    <Button
      variant="primary"
      onClick={onSave}
      disabled={isSaving}
      className="journalit-modal-actions__primary create-setup-button accent-button"
    >
      {isSaving
        ? t(
            isEditMode
              ? 'setups.edit.button.saving'
              : 'setups.create.button.creating'
          )
        : confirmRename
          ? t('setups.edit.button.rename-and-update')
          : t(
              isEditMode
                ? 'setups.edit.button.save'
                : 'setups.create.button.create'
            )}
    </Button>
  </div>
);

export function openCreateSetupModal(
  plugin: JournalitPlugin,
  onSave: (setup: Setup) => void,
  setup?: Setup,
  onDelete?: (setup: Setup) => void
): void {
  new FormDrawer({
    plugin,
    key: setup ? `edit-setup:${setup.id}` : 'create-setup',
    title: setup ? t('setups.edit.title') : t('setups.create.title'),
    panelClassName: 'journalit-create-setup-drawer',
    unsavedChangesMessage: [{ text: t('form.modal.unsaved-changes.body2') }],
    render: (controls) => (
      <CreateSetupModalContent
        plugin={plugin}
        setup={setup}
        onSave={onSave}
        onDelete={onDelete}
        onModalClose={controls.closeWithoutConfirm}
        onRequestClose={controls.requestClose}
        closeHandle={controls.closeHandle}
      />
    ),
  }).open();
}

export function openEditSetupModal(
  plugin: JournalitPlugin,
  setup: Setup,
  onSave: (setup: Setup) => void,
  onDelete?: (setup: Setup) => void
): void {
  openCreateSetupModal(plugin, onSave, setup, onDelete);
}
