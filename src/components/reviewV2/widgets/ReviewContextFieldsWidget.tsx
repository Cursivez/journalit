import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { SETTINGS_TAB_IDS } from '../../../settings/types';
import { OPEN_REVIEW_FIELDS_REQUEST } from '../../../settings/settingsOpenRequests';
import { TFile } from 'obsidian';
import JournalitPlugin from '../../../main';
import { useReviewReadOnly } from '../ReviewReadOnlyContext';
import { Input } from '../../core/Input';
import { NumberInput } from '../../core/NumberInput';
import { Select } from '../../core/Select';
import { ComboBox } from '../../core/ComboBox';
import { FastDateTimeInput } from '../../core/FastDateTimeInput';
import { Button } from '../../ui/Button';
import { t } from '../../../lang/helpers';
import { parseLocalDateSafe } from '../../../utils/dateUtils';
import { eventBus } from '../../../services/events/EventBus';
import { getReviewChangedPaths } from '../../../services/events/reviewChangedPaths';
import type {
  InheritedReviewContext,
  ReviewContextSource,
} from '../../../services/ReviewContextInheritanceService';
import {
  CustomFieldDefinition,
  CustomFieldType,
  validateCustomFieldValue,
} from '../../../types/customFields';
import type {
  CustomReviewFieldDefinition,
  CustomReviewFieldGroup,
  ReviewFieldReviewType,
} from '../../../types/reviewCustomFields';
import type { ReviewContextFieldsWidgetConfig } from '../../../types/reviewV2';
import { isContextTimeframeOpen } from './reviewContextTimeframes';
import {
  readReviewCustomFieldValuesByIdFromFrontmatter,
  mergeReviewCustomFieldsFrontmatter,
} from '../../../utils/reviewCustomFieldPersistence';
import { InvalidContextMessage } from './InvalidContextMessage';
import { groupReviewFieldsByConfiguredOrder } from './reviewContextFieldGrouping';
import { openReviewWidgetFile } from '../reviewWidgetNavigation';
import {
  shareCaptureExcludeProps,
  shareLoadingProps,
} from '../../../services/share/brandedCapture';
import { processFrontmatter } from '../../../utils/frontmatterWrite';

interface ReviewContextFieldsWidgetProps {
  filePath: string;
  plugin: JournalitPlugin;
  config?: ReviewContextFieldsWidgetConfig;
  preview?: boolean;
  previewReviewType?: ReviewFieldReviewType;
}

type ReviewNoteFrontmatterType =
  | 'drc'
  | 'weekly-review'
  | 'monthly-review'
  | 'quarterly-review'
  | 'yearly-review';

const FRONTMATTER_TYPE_TO_REVIEW_TYPE: Record<
  ReviewNoteFrontmatterType,
  ReviewFieldReviewType
> = {
  drc: 'drc',
  'weekly-review': 'weekly',
  'monthly-review': 'monthly',
  'quarterly-review': 'quarterly',
  'yearly-review': 'yearly',
};

const SAVE_DEBOUNCE_MS = 500;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return isRecord(value) ? value : undefined;
}

function isReviewNoteType(value: unknown): value is ReviewNoteFrontmatterType {
  return (
    value === 'drc' ||
    value === 'weekly-review' ||
    value === 'monthly-review' ||
    value === 'quarterly-review' ||
    value === 'yearly-review'
  );
}

function toValidationField(
  field: CustomReviewFieldDefinition
): CustomFieldDefinition {
  return {
    ...field,
    options: field.options?.map((option) => ({ value: option, label: option })),
  };
}

function getDefaultFieldValue(field: CustomReviewFieldDefinition): unknown {
  if (field.type === CustomFieldType.MULTISELECT) return [];
  if (field.type === CustomFieldType.NUMBER) return undefined;
  return '';
}

function getCompactSourceLabel(source: ReviewContextSource): string {
  return getReviewTypeSourceLabel(source.type);
}

function getReviewTypeSourceLabel(type: ReviewFieldReviewType): string {
  switch (type) {
    case 'yearly':
      return t('common.year');
    case 'quarterly':
      return t('common.quarter');
    case 'monthly':
      return t('common.month');
    case 'weekly':
      return t('common.week');
    case 'drc':
      return 'DRC';
    default: {
      const exhaustive: never = type;
      return exhaustive;
    }
  }
}

function reviewContextValueToString(value: unknown): string {
  if (value === undefined || value === null) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean')
    return String(value);
  if (value instanceof Date) return value.toISOString();
  return JSON.stringify(value);
}

function formatReviewContextDisplayValue(value: unknown): string {
  
  const displayValue = Array.isArray(value)
    ? value
        .flatMap((item) => {
          const text = reviewContextValueToString(item).trim();
          return text ? [text] : [];
        })
        .join(', ')
    : reviewContextValueToString(value).trim();
  return displayValue || t('common.none');
}

function getTargetDateFromFrontmatter(
  frontmatter: Record<string, unknown>
): Date | null {
  const dateFields = [
    frontmatter.date,
    frontmatter.weekStart,
    frontmatter.monthStart,
    frontmatter.quarterStart,
    frontmatter.yearStart,
  ];

  for (const value of dateFields) {
    if (typeof value !== 'string') continue;
    const parsed = parseLocalDateSafe(value);
    if (parsed) return parsed;
  }

  return null;
}

function readContextFieldsDisplay(
  config: ReviewContextFieldsWidgetProps['config']
) {
  return {
    showInherited: config?.showInherited ?? true,
    showLocal: config?.showLocal ?? true,
    hideEmpty: config?.hideEmpty ?? false,
  };
}

const ReviewContextFieldsEmpty: React.FC<{
  readOnly: boolean;
  onConfigure: () => void;
}> = ({ readOnly, onConfigure }) => (
  <div className="review-context-fields-empty">
    <p>{t('widget.review-context-fields.empty-title')}</p>
    
    <p {...shareCaptureExcludeProps}>
      {t('widget.review-context-fields.empty-desc')}
    </p>
    {!readOnly && (
      <Button
        variant="primary"
        onClick={onConfigure}
        {...shareCaptureExcludeProps}
      >
        {t('widget.review-context-fields.configure')}
      </Button>
    )}
  </div>
);

export const ReviewContextFieldsWidget: React.FC<ReviewContextFieldsWidgetProps> =
  React.memo(({ filePath, plugin, config, preview, previewReviewType }) => {
    const embeddedReadOnly = useReviewReadOnly();
    const readOnly = preview || embeddedReadOnly;
    const [reviewType, setReviewType] = useState<ReviewFieldReviewType | null>(
      previewReviewType ?? null
    );
    const [fields, setFields] = useState<CustomReviewFieldDefinition[]>([]);
    const [reviewFieldGroups, setReviewFieldGroups] = useState<
      CustomReviewFieldGroup[]
    >([]);
    const [values, setValues] = useState<Record<string, unknown>>({});
    const [inheritedContext, setInheritedContext] =
      useState<InheritedReviewContext | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isEditingLocalContext, setIsEditingLocalContext] = useState(false);
    const [expandAllTimeframes, setExpandAllTimeframes] = useState(false);
    const [loading, setLoading] = useState(true);
    const isLoading = preview ? false : loading;
    const [isValidContext, setIsValidContext] = useState(true);
    const dirtyRef = useRef(false);
    const pendingValuesRef = useRef<Record<string, unknown> | null>(null);
    const persistValuesRef = useRef<
      ((nextValues: Record<string, unknown>) => Promise<void>) | null
    >(null);
    const saveTimeoutRef = useRef<number | null>(null);
    const inheritedRequestIdRef = useRef(0);
    const inheritedDependencyPathsRef = useRef<Set<string>>(new Set());
    const inheritedTargetRef = useRef<{
      type: ReviewFieldReviewType;
      date: Date;
    } | null>(null);

    const service = plugin.customReviewFieldsService;

    const loadInheritedContext = useCallback(
      async (type: ReviewFieldReviewType, targetDate: Date) => {
        const requestId = ++inheritedRequestIdRef.current;
        if (preview) {
          setInheritedContext(null);
          return;
        }

        try {
          const context =
            await plugin.reviewContextInheritanceService.getInheritedContext({
              targetType: type,
              targetDate,
            });
          if (requestId === inheritedRequestIdRef.current) {
            inheritedDependencyPathsRef.current = new Set(
              context.sources.map((source) => source.path)
            );
            setInheritedContext(context);
          }
        } catch (error) {
          console.error(
            '[ReviewContextFieldsWidget] Failed to load inherited review context:',
            error
          );
          if (requestId === inheritedRequestIdRef.current) {
            inheritedDependencyPathsRef.current = new Set();
            setInheritedContext(null);
          }
        }
      },
      [plugin.reviewContextInheritanceService, preview]
    );

    const loadFields = useCallback(
      (type: ReviewFieldReviewType | null) => {
        if (!service || !type) {
          setFields([]);
          return [];
        }

        const editableFields = service.getEditableFieldsForReview(type);
        setFields(editableFields);
        setReviewFieldGroups('getGroups' in service ? service.getGroups() : []);
        return editableFields;
      },
      [service]
    );

    const loadValues = useCallback(() => {
      if (preview) {
        const type = previewReviewType ?? 'drc';
        setReviewType(type);
        loadFields(type);
        setValues({});
        setInheritedContext(null);
        setLoading(false);
        setIsValidContext(true);
        return;
      }

      const file = plugin.app.vault.getAbstractFileByPath(filePath);
      if (!(file instanceof TFile)) {
        setIsValidContext(false);
        setLoading(false);
        return;
      }

      const frontmatter = asRecord(
        plugin.app.metadataCache.getFileCache(file)?.frontmatter
      );
      const type = frontmatter?.type;
      if (!frontmatter || !isReviewNoteType(type)) {
        setIsValidContext(false);
        setLoading(false);
        return;
      }

      const normalizedType = FRONTMATTER_TYPE_TO_REVIEW_TYPE[type];
      const targetDate = getTargetDateFromFrontmatter(frontmatter);
      const editableFields = loadFields(normalizedType);
      inheritedTargetRef.current = targetDate
        ? { type: normalizedType, date: targetDate }
        : null;
      setReviewType(normalizedType);
      setValues(
        readReviewCustomFieldValuesByIdFromFrontmatter(
          frontmatter,
          editableFields
        )
      );
      if (targetDate) {
        setInheritedContext(null);
        void loadInheritedContext(normalizedType, targetDate);
      } else {
        inheritedRequestIdRef.current += 1;
        inheritedDependencyPathsRef.current = new Set();
        setInheritedContext(null);
      }
      setIsValidContext(true);
      setLoading(false);
    }, [
      filePath,
      loadInheritedContext,
      loadFields,
      plugin.app.metadataCache,
      plugin.app.vault,
      preview,
      previewReviewType,
    ]);

    useEffect(() => {
      loadValues();

      if (preview) return;

      const handleMetadataChange = (file: TFile) => {
        if (file.path === filePath) {
          if (!dirtyRef.current) loadValues();
          return;
        }

        if (inheritedDependencyPathsRef.current.has(file.path)) {
          const target = inheritedTargetRef.current;
          if (target) void loadInheritedContext(target.type, target.date);
        }
      };

      const reloadInheritedFromEvent = () => {
        const target = inheritedTargetRef.current;
        if (target) void loadInheritedContext(target.type, target.date);
      };

      const reloadCurrentFromEvent = () => {
        if (dirtyRef.current) {
          reloadInheritedFromEvent();
        } else {
          loadValues();
        }
      };

      const handleFieldsChanged = () => {
        loadFields(reviewType);
        if (!dirtyRef.current) loadValues();
      };

      const reviewChangedUnsubscribe = eventBus.subscribe(
        'review:changed',
        (payload) => {
          if (payload.source === 'review-context-fields') return;
          const changedPaths = getReviewChangedPaths(payload);
          if (changedPaths.includes(filePath)) {
            reloadCurrentFromEvent();
            return;
          }
          if (
            changedPaths.some((changedPath) =>
              inheritedDependencyPathsRef.current.has(changedPath)
            )
          ) {
            reloadInheritedFromEvent();
          }
        }
      );

      plugin.app.metadataCache.on('changed', handleMetadataChange);
      plugin.app.workspace.on(
        'journalit-custom-review-fields-changed',
        handleFieldsChanged
      );
      plugin.app.workspace.on(
        'journalit-custom-review-field-options-changed',
        handleFieldsChanged
      );

      return () => {
        plugin.app.metadataCache.off('changed', handleMetadataChange);
        plugin.app.workspace.off(
          'journalit-custom-review-fields-changed',
          handleFieldsChanged
        );
        plugin.app.workspace.off(
          'journalit-custom-review-field-options-changed',
          handleFieldsChanged
        );
        reviewChangedUnsubscribe();
      };
    }, [
      filePath,
      loadFields,
      loadInheritedContext,
      loadValues,
      plugin.app.metadataCache,
      plugin.app.workspace,
      preview,
      reviewType,
    ]);

    const validateValues = useCallback(
      (nextValues: Record<string, unknown>) => {
        const nextErrors: Record<string, string> = {};
        for (const field of fields) {
          const error = validateCustomFieldValue(
            nextValues[field.id],
            toValidationField(field),
            service?.getFieldOptions(field.id) ?? []
          );
          if (error) nextErrors[field.id] = error;
        }
        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
      },
      [fields, service]
    );

    const persistValues = useCallback(
      async (nextValues: Record<string, unknown>) => {
        if (readOnly || !reviewType) return;
        if (!validateValues(nextValues)) return;

        const file = plugin.app.vault.getAbstractFileByPath(filePath);
        if (!(file instanceof TFile)) return;

        try {
          await processFrontmatter(plugin.app, file, (frontmatter) => {
            const record = asRecord(frontmatter) ?? {};
            record.reviewCustomFields = mergeReviewCustomFieldsFrontmatter(
              record.reviewCustomFields,
              nextValues,
              fields,
              { includeClearedFields: true }
            );
          });

          if (pendingValuesRef.current === nextValues) {
            dirtyRef.current = false;
            pendingValuesRef.current = null;
          }
          eventBus.publish('review:changed', {
            action: 'updated',
            type: reviewType,
            filePath,
            source: 'review-context-fields',
          });
        } catch (error) {
          console.error(
            '[ReviewContextFieldsWidget] Failed to update review custom fields:',
            error
          );
        }
      },
      [fields, filePath, plugin.app, readOnly, reviewType, validateValues]
    );

    useEffect(() => {
      persistValuesRef.current = persistValues;
    }, [persistValues]);

    useEffect(() => {
      return () => {
        if (saveTimeoutRef.current !== null) {
          window.clearTimeout(saveTimeoutRef.current);
        }
        if (dirtyRef.current && pendingValuesRef.current) {
          void persistValuesRef.current?.(pendingValuesRef.current);
        }
      };
    }, []);

    const schedulePersist = useCallback(
      (nextValues: Record<string, unknown>) => {
        dirtyRef.current = true;
        pendingValuesRef.current = nextValues;
        if (saveTimeoutRef.current !== null) {
          window.clearTimeout(saveTimeoutRef.current);
        }
        saveTimeoutRef.current = window.setTimeout(() => {
          saveTimeoutRef.current = null;
          void persistValues(nextValues);
        }, SAVE_DEBOUNCE_MS);
      },
      [persistValues]
    );

    const handleChange = useCallback(
      (fieldId: string, value: unknown) => {
        const nextValues = { ...values, [fieldId]: value };
        setValues(nextValues);
        schedulePersist(nextValues);
      },
      [schedulePersist, values]
    );

    const openReviewFieldSettings = useCallback(() => {
      plugin.app.saveLocalStorage(OPEN_REVIEW_FIELDS_REQUEST, '1');
      plugin.openSettingsToTab(SETTINGS_TAB_IDS.CUSTOM_FIELDS);
    }, [plugin]);

    const handleOpenSourceReview = useCallback(
      async (source: ReviewContextSource) => {
        if (preview) return;

        try {
          if (!source.exists) {
            const date = inheritedTargetRef.current?.date ?? new Date();
            switch (source.type) {
              case 'weekly': {
                const weeklyService =
                  await plugin.serviceManager.getWeeklyReviewService();
                await weeklyService.createWeeklyReview(date);
                break;
              }
              case 'monthly': {
                const monthlyService =
                  await plugin.serviceManager.getMonthlyReviewService();
                await monthlyService.createMonthlyReview(date);
                break;
              }
              case 'quarterly': {
                const quarterlyService =
                  await plugin.serviceManager.getQuarterlyReviewService();
                await quarterlyService.createQuarterlyReview(date);
                break;
              }
              case 'yearly': {
                const yearlyService =
                  await plugin.serviceManager.getYearlyReviewService();
                await yearlyService.createYearlyReview(date);
                break;
              }
              case 'drc':
                return;
            }
          }

          await openReviewWidgetFile(plugin, source.path);
          if (!dirtyRef.current) {
            loadValues();
          } else {
            const target = inheritedTargetRef.current;
            if (target) void loadInheritedContext(target.type, target.date);
          }
        } catch (error) {
          console.error(
            '[ReviewContextFieldsWidget] Failed to open inherited review context source:',
            error
          );
        }
      },
      [loadInheritedContext, loadValues, plugin, preview]
    );

    const inheritedFieldDefinitions = useMemo(
      () =>
        reviewType
          ? (service?.getInheritedFieldsForReview(reviewType) ?? [])
          : [],
      [reviewType, service]
    );
    const selectedFieldIds = useMemo(
      () =>
        new Set(
          (config?.fieldIds || '').split(',').flatMap((fieldId) => {
            const trimmed = fieldId.trim();
            return trimmed ? [trimmed] : [];
          })
        ),
      [config?.fieldIds]
    );
    const filterFieldByConfig = useCallback(
      (field: CustomReviewFieldDefinition): boolean => {
        const selectionMode = config?.selectionMode ?? 'all';
        if (selectionMode === 'group') {
          return Boolean(config?.groupId) && field.groupId === config?.groupId;
        }
        if (selectionMode === 'fields') {
          return selectedFieldIds.has(field.id);
        }
        return true;
      },
      [config?.groupId, config?.selectionMode, selectedFieldIds]
    );
    const { showInherited, showLocal, hideEmpty } =
      readContextFieldsDisplay(config);
    const visibleEditableFields = useMemo(
      () => fields.filter(filterFieldByConfig),
      [fields, filterFieldByConfig]
    );
    const visibleInheritedFieldDefinitions = useMemo(
      () =>
        showInherited
          ? inheritedFieldDefinitions.filter(filterFieldByConfig)
          : [],
      [filterFieldByConfig, inheritedFieldDefinitions, showInherited]
    );
    const inheritedSourceTypes = useMemo(
      () =>
        new Set(
          visibleInheritedFieldDefinitions.flatMap((field) =>
            field.inheritance.sources.filter((sourceType) =>
              field.scope.reviewTypes.includes(sourceType)
            )
          )
        ),
      [visibleInheritedFieldDefinitions]
    );
    const inheritedSources = useMemo(
      () =>
        showInherited
          ? (inheritedContext?.sources ?? []).filter((source) =>
              inheritedSourceTypes.has(source.type)
            )
          : [],
      [inheritedContext?.sources, inheritedSourceTypes, showInherited]
    );
    const hasInheritedContext = inheritedSources.length > 0;

    const groupedFields = useMemo(() => {
      const fieldMap = new Map<string, CustomReviewFieldDefinition>();
      for (const field of visibleInheritedFieldDefinitions) {
        fieldMap.set(field.id, field);
      }
      if (showLocal) {
        for (const field of visibleEditableFields) {
          fieldMap.set(field.id, field);
        }
      }

      return groupReviewFieldsByConfiguredOrder(
        Array.from(fieldMap.values()),
        reviewFieldGroups,
        t('widget.review-context-fields.group.default')
      );
    }, [
      showLocal,
      visibleEditableFields,
      visibleInheritedFieldDefinitions,
      reviewFieldGroups,
    ]);

    if (!isValidContext) {
      return (
        <InvalidContextMessage
          widgetType={t('widget.review-context-fields.name')}
        />
      );
    }

    if (isLoading) {
      return (
        <div className="journalit-widget-loading" {...shareLoadingProps}>
          {t('common.loading')}
        </div>
      );
    }

    if (!service) {
      return (
        <div className="review-context-fields-empty">
          {t('widget.review-context-fields.service-unavailable')}
        </div>
      );
    }

    if (groupedFields.length === 0 && !hasInheritedContext) {
      return (
        <ReviewContextFieldsEmpty
          readOnly={readOnly}
          onConfigure={openReviewFieldSettings}
        />
      );
    }

    const canEditLocalContext =
      !readOnly && showLocal && visibleEditableFields.length > 0;
    const localSourceLabel = reviewType
      ? getReviewTypeSourceLabel(reviewType)
      : 'Local';
    const editableFieldsForDisplay = showLocal ? visibleEditableFields : [];
    const editableFieldIdsForDisplay = new Set(
      editableFieldsForDisplay.map((field) => field.id)
    );
    const canExpandTimeframes =
      !isEditingLocalContext &&
      hasCollapsibleTimeframes(
        groupedFields,
        inheritedSources,
        editableFieldIdsForDisplay
      );

    return (
      <div className="review-context-fields">
        {groupedFields.length > 0 && (
          <section className="review-context-fields-inherited">
            <ContextFieldsHeader
              canExpandTimeframes={canExpandTimeframes}
              expandAllTimeframes={expandAllTimeframes}
              onToggleExpandAll={() =>
                setExpandAllTimeframes((current) => !current)
              }
              canEdit={canEditLocalContext}
              isEditing={isEditingLocalContext}
              onToggleEdit={() =>
                setIsEditingLocalContext((current) => !current)
              }
            />
            <div className="review-context-fields-local-groups">
              {groupedFields.map(({ groupKey, group, fields: groupFields }) => (
                <div
                  key={groupKey}
                  className="review-context-fields-local-group"
                >
                  <div className="review-context-fields-local-group-title">
                    {group}
                  </div>
                  <InheritedContextFieldGroups
                    sources={inheritedSources}
                    fields={groupFields}
                    localValues={values}
                    editableFields={editableFieldsForDisplay}
                    isEditing={isEditingLocalContext}
                    expandAll={expandAllTimeframes}
                    hideEmpty={hideEmpty}
                    service={service}
                    errors={errors}
                    onLocalChange={(field, value) =>
                      void handleChange(field, value)
                    }
                    onOpenSource={(source) =>
                      void handleOpenSourceReview(source)
                    }
                    localSourceLabel={localSourceLabel}
                    preview={preview}
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  });

ReviewContextFieldsWidget.displayName = 'ReviewContextFieldsWidget';


function hasCollapsibleTimeframes(
  groupedFields: Array<{ fields: CustomReviewFieldDefinition[] }>,
  sources: ReviewContextSource[],
  editableFieldIds: Set<string>
): boolean {
  return groupedFields.some(({ fields }) =>
    fields.some(
      (field) =>
        !isShortContextField(field) &&
        getVisibleInheritedEntries(
          field,
          sources,
          editableFieldIds.has(field.id)
        ).length > 1
    )
  );
}

const ContextFieldsHeader: React.FC<{
  canExpandTimeframes: boolean;
  expandAllTimeframes: boolean;
  onToggleExpandAll: () => void;
  canEdit: boolean;
  isEditing: boolean;
  onToggleEdit: () => void;
}> = ({
  canExpandTimeframes,
  expandAllTimeframes,
  onToggleExpandAll,
  canEdit,
  isEditing,
  onToggleEdit,
}) => (
  <div
    className="review-context-fields-inherited-header"
    {...shareCaptureExcludeProps}
  >
    {canExpandTimeframes ? (
      <button
        type="button"
        className="journalit-native-button journalit-native-button--unstyled journalit-reviewv2-context-action"
        aria-pressed={expandAllTimeframes}
        onClick={onToggleExpandAll}
      >
        {expandAllTimeframes
          ? t('widget.review-context-fields.collapse-all')
          : t('widget.review-context-fields.expand-all')}
      </button>
    ) : null}
    {canEdit ? (
      <Button
        variant="secondary"
        size="small"
        className="review-context-fields-edit-toggle"
        {...shareCaptureExcludeProps}
        onClick={onToggleEdit}
      >
        {isEditing ? t('button.done') : t('button.edit')}
      </Button>
    ) : null}
  </div>
);

interface InheritedContextFieldGroupsProps {
  sources: ReviewContextSource[];
  fields: CustomReviewFieldDefinition[];
  localValues: Record<string, unknown>;
  editableFields: CustomReviewFieldDefinition[];
  isEditing: boolean;
  expandAll: boolean;
  hideEmpty: boolean;
  service: JournalitPlugin['customReviewFieldsService'];
  errors: Record<string, string>;
  onLocalChange: (fieldId: string, value: unknown) => void;
  onOpenSource: (source: ReviewContextSource) => void;
  localSourceLabel: string;
  preview?: boolean;
}

const InheritedContextFieldGroups: React.FC<
  InheritedContextFieldGroupsProps
> = ({
  sources,
  fields,
  localValues,
  editableFields,
  isEditing,
  expandAll,
  hideEmpty,
  service,
  errors,
  onLocalChange,
  onOpenSource,
  localSourceLabel,
  preview,
}) => {
  const editableFieldIds = new Set(editableFields.map((field) => field.id));
  const sourceStatuses: Array<{ source: ReviewContextSource; status: string }> =
    [];

  for (const source of sources) {
    const status = !source.exists
      ? t('widget.review-context-fields.source-missing')
      : !source.valid
        ? t('widget.review-context-fields.source-invalid')
        : source.fields.length === 0
          ? t('widget.review-context-fields.source-empty')
          : null;

    if (status) {
      sourceStatuses.push({ source, status });
      continue;
    }
  }

  const sourceStatusList = (
    <ContextSourceStatuses
      sourceStatuses={sourceStatuses}
      preview={preview}
      onOpenSource={onOpenSource}
    />
  );

  if (!isEditing) {
    return (
      <ReadContextFields
        sources={sources}
        fields={fields}
        localValues={localValues}
        editableFieldIds={editableFieldIds}
        expandAll={expandAll}
        hideEmpty={hideEmpty}
        onOpenSource={onOpenSource}
        localSourceLabel={localSourceLabel}
        hasInheritedSources={sources.length > 0}
        preview={preview}
        sourceStatusList={sourceStatusList}
      />
    );
  }

  return (
    <div className="review-context-fields-by-field">
      {fields.map((field) => {
        const isEditable = editableFieldIds.has(field.id);
        const inheritedRows = getVisibleInheritedEntries(
          field,
          sources,
          isEditable
        );
        const localValue = localValues[field.id] ?? getDefaultFieldValue(field);
        const localDisplayValue = formatReviewContextDisplayValue(localValue);
        const hasLocalDisplayValue = localDisplayValue !== t('common.none');

        if (inheritedRows.length === 0 && !isEditable) return null;
        if (
          hideEmpty &&
          inheritedRows.length === 0 &&
          isEditable &&
          !isEditing &&
          !hasLocalDisplayValue
        ) {
          return null;
        }

        return (
          <div key={field.id} className="review-context-fields-field-group">
            <div className="review-context-fields-inherited-label">
              {field.label}
            </div>
            <div className="review-context-fields-field-chain">
              {inheritedRows.map(({ source, sourceLabel, value }) => (
                <div
                  key={`${field.id}:${source.type}:${source.path}`}
                  className="review-context-fields-field-entry"
                >
                  {!preview ? (
                    <button
                      type="button"
                      className="review-context-fields-source-link"
                      onClick={() => onOpenSource(source)}
                    >
                      {sourceLabel}
                    </button>
                  ) : (
                    <span className="review-context-fields-source-label">
                      {sourceLabel}
                    </span>
                  )}
                  <span className="review-context-fields-inherited-value">
                    {value}
                  </span>
                </div>
              ))}
              {isEditable ? (
                <div
                  className={`review-context-fields-field-entry review-context-fields-field-entry--local${isEditing ? ' review-context-fields-field-entry--editing' : ''}`}
                >
                  <span className="review-context-fields-source-label">
                    {localSourceLabel}
                  </span>
                  {isEditing ? (
                    <div className="review-context-fields-inline-control">
                      <ReviewContextFieldControl
                        field={field}
                        value={localValue}
                        error={errors[field.id]}
                        service={service}
                        onChange={(value) => onLocalChange(field.id, value)}
                      />
                    </div>
                  ) : (
                    <span className="review-context-fields-inherited-value review-context-fields-inherited-value--local">
                      {localDisplayValue}
                    </span>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        );
      })}

      {sourceStatusList}
    </div>
  );
};

interface InheritedContextEntry {
  key: string;
  source: ReviewContextSource;
  sourceLabel: string;
  value: string;
  isEmpty: boolean;
}


function getVisibleInheritedEntries(
  field: CustomReviewFieldDefinition,
  sources: ReviewContextSource[],
  isEditable: boolean
): InheritedContextEntry[] {
  return sources.flatMap((source) => {
    if (!source.exists || !source.valid) return [];
    const inheritedField = source.fields.find(
      (sourceField) => sourceField.fieldId === field.id
    );
    if (!inheritedField) return [];
    if (isEditable && !inheritedField.formattedValue) return [];
    return [
      {
        key: `${source.type}:${source.path}`,
        source,
        sourceLabel: getCompactSourceLabel(source),
        value: inheritedField.formattedValue || t('common.none'),
        isEmpty: !inheritedField.formattedValue,
      },
    ];
  });
}


function isShortContextField(field: CustomReviewFieldDefinition): boolean {
  return field.type !== CustomFieldType.TEXT || field.display.compact === true;
}

const ContextSourceLink: React.FC<{
  entry: InheritedContextEntry;
  preview?: boolean;
  className?: string;
  onOpenSource: (source: ReviewContextSource) => void;
}> = ({ entry, preview, className, onOpenSource }) =>
  preview ? (
    <span className={className}>{entry.sourceLabel}</span>
  ) : (
    <button
      type="button"
      className={`journalit-native-button journalit-native-button--unstyled journalit-reviewv2-context-source review-context-fields-source-link${className ? ` ${className}` : ''}`}
      onClick={() => onOpenSource(entry.source)}
    >
      {entry.sourceLabel}
    </button>
  );

const ContextSourceStatuses: React.FC<{
  sourceStatuses: Array<{ source: ReviewContextSource; status: string }>;
  preview?: boolean;
  onOpenSource: (source: ReviewContextSource) => void;
}> = ({ sourceStatuses, preview, onOpenSource }) =>
  sourceStatuses.length > 0 ? (
    <div className="review-context-fields-source-statuses">
      {sourceStatuses.map(({ source, status }) => {
        const sourceLabel = getCompactSourceLabel(source);
        return (
          <div
            key={`${source.type}:${source.path}`}
            className="review-context-fields-source-status-row"
          >
            {!preview ? (
              <button
                type="button"
                className="review-context-fields-source-link"
                onClick={() => onOpenSource(source)}
              >
                {sourceLabel}
              </button>
            ) : (
              <span className="review-context-fields-source-label">
                {sourceLabel}
              </span>
            )}
            <span className="review-context-fields-source-status">
              {status}
            </span>
          </div>
        );
      })}
    </div>
  ) : null;

interface ReadContextFieldsProps {
  sources: ReviewContextSource[];
  fields: CustomReviewFieldDefinition[];
  localValues: Record<string, unknown>;
  editableFieldIds: Set<string>;
  expandAll: boolean;
  hideEmpty: boolean;
  onOpenSource: (source: ReviewContextSource) => void;
  localSourceLabel: string;
  hasInheritedSources: boolean;
  preview?: boolean;
  sourceStatusList: React.ReactNode;
}

interface ReadContextField {
  field: CustomReviewFieldDefinition;
  inheritedEntries: InheritedContextEntry[];
  
  localValue: string | null;
  hasLocalValue: boolean;
}


function resolveReadContextField(
  field: CustomReviewFieldDefinition,
  sources: ReviewContextSource[],
  localValues: Record<string, unknown>,
  isEditable: boolean,
  hideEmpty: boolean
): ReadContextField | null {
  const inheritedEntries = getVisibleInheritedEntries(
    field,
    sources,
    isEditable
  );
  const localValue = isEditable
    ? formatReviewContextDisplayValue(
        localValues[field.id] ?? getDefaultFieldValue(field)
      )
    : null;
  const hasLocalValue = localValue !== null && localValue !== t('common.none');

  if (inheritedEntries.length === 0 && !isEditable) return null;
  if (hideEmpty && inheritedEntries.length === 0 && !hasLocalValue) return null;
  return { field, inheritedEntries, localValue, hasLocalValue };
}


const ReadContextFields: React.FC<ReadContextFieldsProps> = ({
  sources,
  fields,
  localValues,
  editableFieldIds,
  expandAll,
  hideEmpty,
  onOpenSource,
  localSourceLabel,
  hasInheritedSources,
  preview,
  sourceStatusList,
}) => {
  const readFields = fields.flatMap((field) => {
    const readField = resolveReadContextField(
      field,
      sources,
      localValues,
      editableFieldIds.has(field.id),
      hideEmpty
    );
    return readField ? [readField] : [];
  });
  const facts = readFields.filter(({ field }) => isShortContextField(field));
  const sections = readFields.filter(
    ({ field }) => !isShortContextField(field)
  );

  return (
    <div className="review-context-fields-read">
      {facts.length > 0 ? (
        <div className="review-context-fields-facts">
          {facts.map(
            ({ field, inheritedEntries, localValue, hasLocalValue }) => (
              <ContextFact
                key={field.id}
                field={field}
                inheritedEntries={inheritedEntries}
                localValue={hasLocalValue ? localValue : null}
                localSourceLabel={localSourceLabel}
                preview={preview}
                onOpenSource={onOpenSource}
              />
            )
          )}
        </div>
      ) : null}
      {sections.map(
        ({ field, inheritedEntries, localValue, hasLocalValue }) => (
          <ContextPeekField
            key={`${field.id}:${expandAll ? 'expanded' : 'default'}`}
            field={field}
            inheritedEntries={inheritedEntries}
            localValue={localValue}
            hasLocalValue={hasLocalValue}
            showLocalLabel={
              !hasLocalValue ||
              (inheritedEntries.length === 0 && hasInheritedSources)
            }
            hideEmptyLocal={hideEmpty}
            localSourceLabel={localSourceLabel}
            expandAll={expandAll}
            preview={preview}
            onOpenSource={onOpenSource}
          />
        )
      )}
      {sourceStatusList}
    </div>
  );
};

const ContextFact: React.FC<{
  field: CustomReviewFieldDefinition;
  inheritedEntries: InheritedContextEntry[];
  localValue: string | null;
  localSourceLabel: string;
  preview?: boolean;
  onOpenSource: (source: ReviewContextSource) => void;
}> = ({
  field,
  inheritedEntries,
  localValue,
  localSourceLabel,
  preview,
  onOpenSource,
}) => {
  
  const trail = inheritedEntries.filter(({ isEmpty }) => !isEmpty).reverse();
  const lead = localValue === null ? trail.shift() : undefined;

  return (
    <div className="review-context-fields-fact">
      <span className="review-context-fields-fact-label">{field.label}</span>
      <span className="review-context-fields-fact-value">
        {localValue ?? lead?.value ?? t('common.none')}
        <span className="review-context-fields-fact-source">
          {lead ? lead.sourceLabel : localSourceLabel}
        </span>
      </span>
      {trail.length > 0 ? (
        <span className="review-context-fields-fact-trail">
          {trail.map((entry) => (
            <span key={entry.key} className="review-context-fields-fact-past">
              <ContextSourceLink
                entry={entry}
                preview={preview}
                onOpenSource={onOpenSource}
              />{' '}
              {entry.value}
            </span>
          ))}
        </span>
      ) : null}
    </div>
  );
};

const ContextPeekField: React.FC<{
  field: CustomReviewFieldDefinition;
  inheritedEntries: InheritedContextEntry[];
  localValue: string | null;
  hasLocalValue: boolean;
  showLocalLabel: boolean;
  hideEmptyLocal: boolean;
  localSourceLabel: string;
  expandAll: boolean;
  preview?: boolean;
  onOpenSource: (source: ReviewContextSource) => void;
}> = ({
  field,
  inheritedEntries,
  localValue,
  hasLocalValue,
  showLocalLabel,
  hideEmptyLocal,
  localSourceLabel,
  expandAll,
  preview,
  onOpenSource,
}) => {
  
  
  
  const nearestKey = inheritedEntries[inheritedEntries.length - 1]?.key;
  const [flippedKeys, setFlippedKeys] = useState<ReadonlySet<string>>(
    () => new Set()
  );
  const isOpen = (key: string) =>
    isContextTimeframeOpen(key, nearestKey, expandAll, flippedKeys);
  const everyOpen = inheritedEntries.every(({ key }) => isOpen(key));
  const toggle = (key: string) =>
    setFlippedKeys((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  const showLocal = localValue !== null && (hasLocalValue || !hideEmptyLocal);

  return (
    <section className="review-context-fields-field-group">
      <div className="review-context-fields-field-heading">
        <div className="review-context-fields-inherited-label">
          {field.label}
        </div>
        {inheritedEntries.length > 1 && !expandAll ? (
          <button
            type="button"
            className="journalit-native-button journalit-native-button--unstyled journalit-reviewv2-context-action"
            {...shareCaptureExcludeProps}
            onClick={() =>
              setFlippedKeys(
                everyOpen
                  ? new Set()
                  : new Set(
                      inheritedEntries.flatMap(({ key }) =>
                        key === nearestKey ? [] : [key]
                      )
                    )
              )
            }
          >
            {everyOpen
              ? t('widget.review-context-fields.show-less')
              : t('widget.review-context-fields.show-all', {
                  count: String(inheritedEntries.length),
                })}
          </button>
        ) : null}
      </div>
      {inheritedEntries.length > 0 ? (
        <div className="review-context-fields-rail">
          {inheritedEntries.map((entry) => {
            const open = isOpen(entry.key);
            const canToggle = inheritedEntries.length > 1;
            return (
              <div
                key={entry.key}
                className={`review-context-fields-peek${open ? ' is-open' : ''}`}
              >
                <div className="review-context-fields-peek-row">
                  {canToggle ? (
                    <button
                      type="button"
                      className="journalit-native-button journalit-native-button--unstyled journalit-reviewv2-context-chevron"
                      aria-expanded={open}
                      aria-label={t(
                        open
                          ? 'widget.review-context-fields.hide-source'
                          : 'widget.review-context-fields.show-source',
                        { source: entry.sourceLabel }
                      )}
                      onClick={() => toggle(entry.key)}
                    >
                      ›
                    </button>
                  ) : null}
                  <ContextSourceLink
                    entry={entry}
                    preview={preview}
                    className="review-context-fields-peek-source"
                    onOpenSource={onOpenSource}
                  />
                  {!open ? (
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-hidden="true"
                      className="journalit-native-button journalit-native-button--unstyled journalit-reviewv2-context-preview"
                      onClick={() => toggle(entry.key)}
                    >
                      {entry.value}
                    </button>
                  ) : null}
                </div>
                {open ? (
                  <div
                    className={`review-context-fields-peek-body${entry.isEmpty ? ' is-empty' : ''}${canToggle ? ' is-indented' : ''}`}
                  >
                    {entry.value}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}
      {showLocal ? (
        <div
          className={`review-context-fields-own${hasLocalValue ? '' : ' is-empty'}`}
        >
          {showLocalLabel ? (
            <span className="review-context-fields-own-source">
              {localSourceLabel}
            </span>
          ) : null}
          <div className="review-context-fields-own-value">{localValue}</div>
        </div>
      ) : null}
    </section>
  );
};

interface ReviewContextFieldControlProps {
  field: CustomReviewFieldDefinition;
  value: unknown;
  error?: string;
  service: JournalitPlugin['customReviewFieldsService'];
  onChange: (value: unknown) => void;
}

function reviewContextFieldCommonProps(
  field: CustomReviewFieldDefinition,
  value: unknown,
  error: string | undefined,
  onChange: (value: unknown) => void
) {
  return {
    label: field.label,
    value,
    onChange,
    placeholder:
      field.placeholder ||
      t('widget.review-context-fields.input-placeholder', {
        field: field.label,
      }),
    helperText: field.description || field.helperText,
    error,
    required: field.validation?.required || false,
  };
}

const ReviewContextFieldControl: React.FC<ReviewContextFieldControlProps> = ({
  field,
  value,
  error,
  service,
  onChange,
}) => {
  const options = useMemo(() => {
    const predefined = field.options ?? [];
    const saved = service?.getFieldOptions(field.id) ?? [];
    return Array.from(new Set([...predefined, ...saved]));
  }, [field.id, field.options, service]);

  const handleSaveOption = useCallback(
    async (option: string) => {
      if (!field.allowCreateOptions) return;
      await service?.addFieldOption(field.id, option);
    },
    [field.allowCreateOptions, field.id, service]
  );

  const commonProps = reviewContextFieldCommonProps(
    field,
    value,
    error,
    onChange
  );

  switch (field.type) {
    case CustomFieldType.TEXT:
      return (
        <Input
          {...commonProps}
          value={reviewContextValueToString(value)}
          multiline={field.display.compact !== true}
          rows={3}
        />
      );
    case CustomFieldType.NUMBER:
      return (
        <NumberInput
          {...commonProps}
          value={typeof value === 'number' ? value : undefined}
          allowDecimal={true}
          precision={2}
          min={field.validation?.min}
          max={field.validation?.max}
        />
      );
    case CustomFieldType.DROPDOWN:
      if (field.allowCreateOptions) {
        return (
          <ComboBox
            {...commonProps}
            value={reviewContextValueToString(value)}
            options={options}
            isMulti={false}
            allowCreate={true}
            onSaveOption={handleSaveOption}
          />
        );
      }
      return (
        <Select
          {...commonProps}
          value={reviewContextValueToString(value)}
          options={options.map((option) => ({ value: option, label: option }))}
        />
      );
    case CustomFieldType.MULTISELECT:
      return (
        <ComboBox
          {...commonProps}
          value={
            Array.isArray(value) ? value.map(reviewContextValueToString) : []
          }
          options={options}
          isMulti={true}
          allowCreate={field.allowCreateOptions || false}
          onSaveOption={field.allowCreateOptions ? handleSaveOption : undefined}
        />
      );
    case CustomFieldType.DATE:
      return (
        <FastDateTimeInput
          {...commonProps}
          value={reviewContextValueToString(value)}
          includeTime={false}
        />
      );
    case CustomFieldType.DATETIME:
      return (
        <FastDateTimeInput
          {...commonProps}
          value={reviewContextValueToString(value)}
          includeTime={true}
        />
      );
    case CustomFieldType.TIME:
      return (
        <FastDateTimeInput
          {...commonProps}
          value={reviewContextValueToString(value)}
          timeOnly={true}
        />
      );
    default:
      return (
        <div className="review-context-fields-error">
          {t('widget.review-context-fields.unsupported-type')}
        </div>
      );
  }
};
