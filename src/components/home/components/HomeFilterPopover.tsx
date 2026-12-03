import React, { useCallback, useMemo } from 'react';
import type { App } from 'obsidian';
import type { TradeType } from '../../../services/tradelog/types';
import type { HomePeriodSelection } from '../../../settings/homePeriod';
import { DEFAULT_REGULAR_ONLY_TRADE_TYPES } from '../../../settings/viewFiltersDefaults';
import { t, type TranslationKey } from '../../../lang/helpers';
import {
  DEFAULT_HOME_FILTERS,
  normalizeHomeTradeTypes,
} from '../utils/homeTradeTypeUtils';
import { CascadingFilterMenu } from '../../shared/filters/menu/CascadingFilterMenu';
import {
  type FilterMenuEntry,
  checklistNode,
} from '../../shared/filters/menu/menuModel';
import { FILTER_MENU_ICONS } from '../../shared/filters/menu/filterMenuIcons';
import { periodFilterNode } from '../../shared/filters/menu/periodFilterNode';

interface HomeFilterPopoverProps {
  app: App;
  periodSelection: HomePeriodSelection;
  onPeriodChange: (selection: HomePeriodSelection) => void | Promise<void>;
  getPeriodDateRange: () => [Date | null, Date | null];
  selectedTradeTypes: TradeType[];
  onTradeTypesChange: (tradeTypes: TradeType[]) => void | Promise<void>;
  availableAccounts: string[];
  selectedAccounts: string[];
  explicitAllAccountsSelected: boolean;
  onAccountsChange: (
    accounts: string[],
    explicitAllSelected: boolean
  ) => void | Promise<void>;
  onReset: () => void;
  onOpen?: () => void;
}

const TRADE_TYPE_OPTIONS: Array<{
  value: TradeType;
  labelKey: TranslationKey;
}> = [
  { value: 'regular', labelKey: 'tradelog.type.regular' },
  { value: 'missed', labelKey: 'tradelog.type.missed' },
  { value: 'backtest', labelKey: 'tradelog.type.backtest' },
];

export const HomeFilterPopover: React.FC<HomeFilterPopoverProps> = ({
  app,
  periodSelection,
  onPeriodChange,
  getPeriodDateRange,
  selectedTradeTypes,
  onTradeTypesChange,
  availableAccounts,
  selectedAccounts,
  explicitAllAccountsSelected,
  onAccountsChange,
  onReset,
  onOpen,
}) => {
  const normalizedTradeTypes = useMemo(
    () => normalizeHomeTradeTypes(selectedTradeTypes),
    [selectedTradeTypes]
  );
  const accounts = useMemo(
    () =>
      Array.from(new Set(availableAccounts.filter(Boolean))).sort((a, b) =>
        a.localeCompare(b)
      ),
    [availableAccounts]
  );
  const selectedTradeTypeSet = new Set(normalizedTradeTypes);
  const defaultTradeTypesSelected =
    selectedTradeTypeSet.size === DEFAULT_HOME_FILTERS.tradeTypes.length &&
    DEFAULT_HOME_FILTERS.tradeTypes.every((tradeType) =>
      selectedTradeTypeSet.has(tradeType)
    );
  const allAccountsSelected =
    explicitAllAccountsSelected || selectedAccounts.length === 0;
  const visibleAccountSelection = useMemo(
    () => (allAccountsSelected ? [] : selectedAccounts),
    [allAccountsSelected, selectedAccounts]
  );

  const toggleTradeType = useCallback(
    (tradeType: TradeType) => {
      const next = normalizeHomeTradeTypes(
        normalizedTradeTypes.includes(tradeType)
          ? normalizedTradeTypes.filter((value) => value !== tradeType)
          : [...normalizedTradeTypes, tradeType]
      );
      if (
        next.length === normalizedTradeTypes.length &&
        next.every((value, index) => value === normalizedTradeTypes[index])
      ) {
        return;
      }
      void onTradeTypesChange(next);
    },
    [normalizedTradeTypes, onTradeTypesChange]
  );

  const entries = useMemo<FilterMenuEntry[]>(
    () => [
      periodFilterNode({
        selection: periodSelection,
        defaultPeriod: DEFAULT_HOME_FILTERS.period,
        getPeriodDateRange,
        onChange: onPeriodChange,
      }),
      checklistNode({
        id: 'tradeType',
        label: t('home.filters.trade-type'),
        icon: FILTER_MENU_ICONS.tradeType,
        options: TRADE_TYPE_OPTIONS.map((option) => ({
          value: option.value,
          label: t(option.labelKey),
        })),
        selected: normalizedTradeTypes,
        appliedCount: defaultTradeTypesSelected
          ? 0
          : normalizedTradeTypes.length,
        onToggle: (value) => {
          const tradeType = TRADE_TYPE_OPTIONS.find(
            (option) => option.value === value
          )?.value;
          if (tradeType) toggleTradeType(tradeType);
        },
        onClear: () =>
          void onTradeTypesChange([...DEFAULT_REGULAR_ONLY_TRADE_TYPES]),
      }),
      checklistNode({
        id: 'accounts',
        label: t('home.filters.accounts'),
        icon: FILTER_MENU_ICONS.accounts,
        options: accounts.map((account) => ({
          value: account,
          label: account,
        })),
        selected: visibleAccountSelection,
        emptyLabel: t('dashboard.filter.accounts.none-found'),
        onToggle: (account) => {
          const next = visibleAccountSelection.includes(account)
            ? visibleAccountSelection.filter((value) => value !== account)
            : [...visibleAccountSelection, account];
          void onAccountsChange(next, false);
        },
        onClear: () => void onAccountsChange([], true),
      }),
    ],
    [
      accounts,
      defaultTradeTypesSelected,
      normalizedTradeTypes,
      onAccountsChange,
      onPeriodChange,
      getPeriodDateRange,
      onTradeTypesChange,
      periodSelection,
      toggleTradeType,
      visibleAccountSelection,
    ]
  );

  return (
    <CascadingFilterMenu
      app={app}
      entries={entries}
      onReset={onReset}
      className="journalit-home-filter-button"
      onOpenChange={(isOpen) => {
        if (isOpen) onOpen?.();
      }}
    />
  );
};

HomeFilterPopover.displayName = 'HomeFilterPopover';
