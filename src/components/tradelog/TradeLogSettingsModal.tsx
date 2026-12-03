import React, {
  useState,
  useCallback,
  useMemo,
  useRef,
  useEffect,
} from 'react';
import JournalitPlugin from '../../main';
import { t } from '../../lang/helpers';
import {
  registerExternalGuideTarget,
  useGuideAction,
} from '../../guides/GuideRuntimeLayer';
import {
  TRADE_LOG_AVAILABLE_COLUMNS_OPENED_ACTION_ID,
  TRADE_LOG_COLUMN_SETTINGS_MODAL_TARGET_ID,
} from '../../guides/tradeLogGuideIds';
import {
  buildTradeLogColumnDefinitions,
  COLUMN_CATEGORIES,
  ColumnDefinition,
  getColumnCategoryLabel,
  getColumnLabel,
  resolveTradeLogSettings,
} from './columnConfig';
import { CustomTradeLogColumnId, TradeLogColumnId } from '../../settings/types';
import {
  VisibilityEditor,
  VisibilityEditorCategory,
  VisibilityEditorItem,
} from '../shared/visibilityEditor';
import { eventBus } from '../../services/events/EventBus';
import ToggleSwitch from '../ui/ToggleSwitch';
import {
  FormDrawer,
  useFormDrawerCloseState,
  type FormDrawerControls,
} from '../shared/drawer/FormDrawer';
import { DrawerBody, DrawerFooter } from '../shared/drawer/Drawer';
import { Button } from '../ui/Button';
import { notify, notifyError } from '../../utils/notify';

interface TradeLogSettingsModalProps {
  plugin: JournalitPlugin;
  onSave: () => void;
}

interface ColumnWithVisibility extends ColumnDefinition {
  visible: boolean;
}

type PanelTab = 'active' | 'available';

interface InitialState {
  columns: ColumnWithVisibility[];
  expandedMode: boolean;
}

function parseTradeLogColumnId(value: string): TradeLogColumnId | null {
  if (value.startsWith('cf:')) {
    const customId: CustomTradeLogColumnId = `cf:${value.slice(3)}`;
    return customId;
  }

  switch (value) {
    case 'select':
    case 'image':
    case 'account':
    case 'ticker':
    case 'exchange':
    case 'status':
    case 'direction':
    case 'date':
    case 'entryTime':
    case 'exitDate':
    case 'exitTime':
    case 'duration':
    case 'expirationDate':
    case 'daysToExpiry':
    case 'entryPrice':
    case 'exitPrice':
    case 'priceMove':
    case 'stopLoss':
    case 'slDistanceDollar':
    case 'slDistancePercent':
    case 'riskAmount':
    case 'rMultiple':
    case 'maxR':
    case 'maePrice':
    case 'mfePrice':
    case 'mae':
    case 'mfe':
    case 'maePercent':
    case 'mfePercent':
    case 'positionSize':
    case 'positionValue':
    case 'fees':
    case 'dividends':
    case 'pnl':
    case 'returnPercent':
    case 'setups':
    case 'mistakes':
    case 'tags':
    case 'reviewed':
    case 'tradeRating':
    case 'marketBias':
    case 'thesis':
    case 'mtComment':
      return value;
    default:
      return null;
  }
}

function toColumnSettings(columns: readonly ColumnWithVisibility[]): {
  columnVisibility: Partial<Record<TradeLogColumnId, boolean>>;
  columnOrder: TradeLogColumnId[];
} {
  const columnVisibility: Partial<Record<TradeLogColumnId, boolean>> = {};
  const columnOrder: TradeLogColumnId[] = [];
  for (const col of columns) {
    const columnId = parseTradeLogColumnId(col.id);
    if (!columnId) continue;
    columnVisibility[columnId] = col.visible;
    columnOrder.push(columnId);
  }
  return { columnVisibility, columnOrder };
}

function buildColumnsWithVisibility(
  plugin: JournalitPlugin,
  tradeLogState?: {
    columnVisibility?: Partial<Record<TradeLogColumnId, boolean>>;
    columnOrder?: TradeLogColumnId[];
    columnWidths?: Partial<Record<TradeLogColumnId, number>>;
    expandedMode?: boolean;
  }
): ColumnWithVisibility[] {
  const customFields = plugin.customFieldsService?.getFields() || [];
  const resolvedTradeLogState = resolveTradeLogSettings(
    tradeLogState,
    customFields
  );
  const columnVisibility = resolvedTradeLogState.columnVisibility;
  const columnOrder = resolvedTradeLogState.columnOrder;
  const allColumns = buildTradeLogColumnDefinitions(customFields);

  const columnsWithVisibility: ColumnWithVisibility[] = [];
  for (const col of allColumns) {
    if (col.id === 'select') {
      continue;
    }

    columnsWithVisibility.push({
      ...col,
      visible: (() => {
        const columnId = parseTradeLogColumnId(col.id);
        return columnId
          ? (columnVisibility[columnId] ?? col.defaultVisible)
          : col.defaultVisible;
      })(),
    });
  }

  if (columnOrder.length > 0) {
    const ordered: ColumnWithVisibility[] = [];
    const columnsById = new Map(
      columnsWithVisibility.map((column) => [column.id, column])
    );
    for (const id of columnOrder) {
      const column = columnsById.get(id);
      if (column) {
        ordered.push(column);
      }
    }
    const orderedIds = new Set(columnOrder);

    const remaining = columnsWithVisibility.filter((col) => {
      const columnId = parseTradeLogColumnId(col.id);
      return !columnId || !orderedIds.has(columnId);
    });

    return [...ordered, ...remaining];
  }

  return columnsWithVisibility;
}

function useTradeLogSettingsModalModel({
  plugin,
  onSave,
  controls,
}: TradeLogSettingsModalProps & { controls: FormDrawerControls }) {
  const { requestClose, closeWithoutConfirm, closeHandle } = controls;
  const emitGuideAction = useGuideAction();
  const [columns, setColumns] = useState<ColumnWithVisibility[]>(() => {
    return buildColumnsWithVisibility(
      plugin,
      plugin.uiStateManager.getState().tradeLog
    );
  });

  const [activeTab, setActiveTab] = useState<PanelTab>('active');
  const lastActiveTabRef = useRef<PanelTab>('active');
  const [isSaving, setIsSaving] = useState(false);
  const [expandedMode, setExpandedMode] = useState<boolean>(() => {
    return (
      resolveTradeLogSettings(
        plugin.uiStateManager.getState().tradeLog,
        plugin.customFieldsService?.getFields() || []
      ).expandedMode ?? false
    );
  });

  const initialStateRef = useRef<InitialState>({
    columns: columns.map((col) => ({ ...col })),
    expandedMode,
  });

  useEffect(() => {
    const handleCustomFieldsChanged = () => {
      const persistedTradeLogSettings = resolveTradeLogSettings(
        plugin.uiStateManager.getState().tradeLog,
        plugin.customFieldsService?.getFields() || []
      );

      initialStateRef.current = {
        columns: buildColumnsWithVisibility(plugin, persistedTradeLogSettings),
        expandedMode: persistedTradeLogSettings.expandedMode ?? false,
      };

      setColumns((prevColumns) => {
        const columnVisibility: Partial<Record<TradeLogColumnId, boolean>> = {};
        const columnOrder: TradeLogColumnId[] = [];
        for (const column of prevColumns) {
          const columnId = parseTradeLogColumnId(column.id);
          if (!columnId) continue;
          columnVisibility[columnId] = column.visible;
          columnOrder.push(columnId);
        }

        return buildColumnsWithVisibility(plugin, {
          columnVisibility,
          columnOrder,
          expandedMode,
        });
      });
    };

    plugin.app.workspace.on(
      'journalit-custom-fields-changed',
      handleCustomFieldsChanged
    );

    return () => {
      plugin.app.workspace.off(
        'journalit-custom-fields-changed',
        handleCustomFieldsChanged
      );
    };
  }, [expandedMode, plugin]);

  useEffect(() => {
    if (lastActiveTabRef.current !== 'available' && activeTab === 'available') {
      emitGuideAction(TRADE_LOG_AVAILABLE_COLUMNS_OPENED_ACTION_ID);
    }
    lastActiveTabRef.current = activeTab;
  }, [activeTab, emitGuideAction]);

  const isDirty = useCallback((): boolean => {
    const initial = initialStateRef.current;

    if (expandedMode !== initial.expandedMode) return true;

    const currentVisible = columns.filter((c) => c.visible);
    const initialVisible = initial.columns.filter((c) => c.visible);

    if (currentVisible.length !== initialVisible.length) return true;

    for (let i = 0; i < currentVisible.length; i++) {
      if (currentVisible[i].id !== initialVisible[i].id) return true;
    }

    return false;
  }, [columns, expandedMode]);

  useFormDrawerCloseState(closeHandle, isSaving, isDirty);

  useEffect(() => {
    if (!isDirty()) {
      eventBus.publish('tradelog:column-preview', { preview: null });
      return;
    }
    eventBus.publish('tradelog:column-preview', {
      preview: { ...toColumnSettings(columns), expandedMode },
    });
  }, [columns, expandedMode, isDirty]);
  useEffect(
    () => () => eventBus.publish('tradelog:column-preview', { preview: null }),
    []
  );

  const activeColumns = useMemo(
    () => columns.filter((col) => col.visible),
    [columns]
  );
  const availableColumns = useMemo(
    () => columns.filter((col) => !col.visible),
    [columns]
  );

  const handleReorderColumn = useCallback(
    (activeId: string, overId: string) => {
      if (activeId === overId) {
        return;
      }

      setColumns((prevColumns) => {
        const visibleColumns = prevColumns.filter((col) => col.visible);
        const hiddenColumns = prevColumns.filter((col) => !col.visible);

        const oldIndex = visibleColumns.findIndex((col) => col.id === activeId);
        const newIndex = visibleColumns.findIndex((col) => col.id === overId);

        if (oldIndex === -1 || newIndex === -1) {
          return prevColumns;
        }

        const newVisibleColumns = [...visibleColumns];
        const [movedItem] = newVisibleColumns.splice(oldIndex, 1);
        newVisibleColumns.splice(newIndex, 0, movedItem);

        return [...newVisibleColumns, ...hiddenColumns];
      });
    },
    []
  );

  const handleAddColumn = useCallback((columnId: string) => {
    setColumns((prevColumns) => {
      const updatedColumns = prevColumns.map((col) =>
        col.id === columnId ? { ...col, visible: true } : col
      );
      const visible = updatedColumns.filter((col) => col.visible);
      const hidden = updatedColumns.filter((col) => !col.visible);
      const addedCol = visible.find((col) => col.id === columnId);
      const restVisible = visible.filter((col) => col.id !== columnId);
      return addedCol ? [...restVisible, addedCol, ...hidden] : updatedColumns;
    });
  }, []);

  const handleRemoveColumn = useCallback(
    (columnId: string) => {
      const visibleCount = columns.filter((col) => col.visible).length;
      if (visibleCount <= 1) {
        notifyError(t('notice.error.column-required'));
        return;
      }
      setColumns((prevColumns) =>
        prevColumns.map((col) =>
          col.id === columnId ? { ...col, visible: false } : col
        )
      );
    },
    [columns]
  );

  const handleSave = useCallback(async () => {
    try {
      setIsSaving(true);

      const { columnVisibility, columnOrder } = toColumnSettings(columns);

      const currentTradeLog = plugin.uiStateManager.getState().tradeLog;
      plugin.uiStateManager
        .updateState({
          tradeLog: {
            columnVisibility,
            columnOrder,
            columnWidths: currentTradeLog?.columnWidths || {},
            expandedMode,
          },
        })
        .catch((error) => {
          console.error('Failed to persist UI state:', error);
        });

      eventBus.publish('settings:changed', { component: 'tradeLog' });

      notify(t('notice.tradelog-saved'));

      onSave();

      closeWithoutConfirm();
    } catch (error) {
      console.error('Error saving TradeLog settings:', error);
      notifyError(t('notice.error.save-settings'), error);
    } finally {
      setIsSaving(false);
    }
  }, [columns, expandedMode, plugin, onSave, closeWithoutConfirm]);

  const handleCancel = useCallback(() => {
    requestClose();
  }, [requestClose]);

  const handleReset = useCallback(() => {
    const defaultTradeLogSettings = resolveTradeLogSettings(
      undefined,
      plugin.customFieldsService?.getFields() || []
    );

    setColumns(buildColumnsWithVisibility(plugin, defaultTradeLogSettings));
    setExpandedMode(defaultTradeLogSettings.expandedMode ?? false);
  }, [plugin]);

  return {
    activeTab,
    setActiveTab,
    isSaving,
    expandedMode,
    setExpandedMode,
    activeColumns,
    availableColumns,
    handleReorderColumn,
    handleAddColumn,
    handleRemoveColumn,
    handleSave,
    handleCancel,
    handleReset,
  };
}

const toEditorItem = (column: ColumnWithVisibility): VisibilityEditorItem => ({
  id: column.id,
  label: getColumnLabel(column),
  category: column.category,
});

const TradeLogSettingsModalContent: React.FC<
  TradeLogSettingsModalProps & { controls: FormDrawerControls }
> = ({ plugin, onSave, controls }) => {
  const {
    activeTab,
    setActiveTab,
    isSaving,
    expandedMode,
    setExpandedMode,
    activeColumns,
    availableColumns,
    handleReorderColumn,
    handleAddColumn,
    handleRemoveColumn,
    handleSave,
    handleCancel,
    handleReset,
  } = useTradeLogSettingsModalModel({ plugin, onSave, controls });

  const editorCategories: VisibilityEditorCategory[] = COLUMN_CATEGORIES.map(
    (category) => ({
      id: category.id,
      label: getColumnCategoryLabel(category.id),
    })
  );

  return (
    <DrawerBody scroll="nested">
      <div className="tradelog-settings-modal-body">
        <VisibilityEditor
          contentClassName="journalit-drawer-scroller"
          activeItems={activeColumns.map(toEditorItem)}
          availableItems={availableColumns.map(toEditorItem)}
          categories={editorCategories}
          activeTab={activeTab}
          onActiveTabChange={setActiveTab}
          activeTabLabel={t('tradelog.settings.tab-active')}
          availableTabLabel={t('tradelog.settings.tab-hidden')}
          activeDescription={t('tradelog.settings.active-desc')}
          availableDescription={t('tradelog.settings.available-desc')}
          emptyActiveText={t('tradelog.settings.no-active')}
          emptyAvailableText={t('tradelog.settings.all-active')}
          getAddAriaLabel={(label) => `Show ${label} column`}
          getRemoveAriaLabel={(label) => `Hide ${label} column`}
          onReorder={handleReorderColumn}
          onAdd={handleAddColumn}
          onRemove={handleRemoveColumn}
          canRemoveItem={() => activeColumns.length > 1}
        />

        <div className="tradelog-settings-display-mode">
          <div className="display-mode-label">
            <span className="display-mode-title">
              {t('tradelog.settings.expanded-view')}
            </span>
            <span className="display-mode-description">
              {t('tradelog.settings.expanded-view-desc')}
            </span>
          </div>
          <ToggleSwitch
            checked={expandedMode}
            onChange={setExpandedMode}
            ariaLabel={t('tradelog.settings.expanded-view-aria')}
          />
        </div>
      </div>

      <DrawerFooter>
        <div className="tradelog-settings-modal-buttons">
          <Button
            variant="plain"
            size="small"
            onClick={() => void handleReset()}
            disabled={isSaving}
            className="reset-button"
          >
            {t('tradelog.settings.reset')}
          </Button>
          <Button
            size="small"
            onClick={() => void handleCancel()}
            disabled={isSaving}
          >
            {t('button.cancel')}
          </Button>
          <Button
            variant="primary"
            size="small"
            onClick={() => void handleSave()}
            disabled={isSaving}
          >
            {isSaving ? t('tradelog.settings.saving') : t('button.save')}
          </Button>
        </div>
      </DrawerFooter>
    </DrawerBody>
  );
};

export function openTradeLogSettingsModal(
  props: TradeLogSettingsModalProps & { onClose: () => void }
): FormDrawer {
  return new FormDrawer({
    plugin: props.plugin,
    key: 'trade-log-columns',
    title: t('tradelog.batch.column-settings'),
    panelClassName: 'tradelog-settings-drawer',
    size: 'narrow',
    backdrop: 'clear',
    unsavedChangesMessage: [
      { text: t('tradelog.settings.modal.unsaved-changes.body1') },
      { text: t('tradelog.settings.modal.unsaved-changes.body2') },
    ],
    onPanel: (panel) =>
      registerExternalGuideTarget(
        TRADE_LOG_COLUMN_SETTINGS_MODAL_TARGET_ID,
        panel
      ),
    onClosed: props.onClose,
    render: (controls) => (
      <TradeLogSettingsModalContent
        plugin={props.plugin}
        onSave={props.onSave}
        controls={controls}
      />
    ),
  }).open();
}
