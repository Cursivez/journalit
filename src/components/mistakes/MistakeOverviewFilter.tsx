import React, { useId, useMemo } from 'react';
import type { App } from 'obsidian';

import { t, tPlural } from '../../lang/helpers';
import {
  DEFAULT_MISTAKE_OVERVIEW_PERIOD,
  MISTAKE_OVERVIEW_WINDOWS,
  MISTAKE_TRADE_SIDES,
  NO_SETUP_MISTAKE_FILTER_VALUE,
  UNTAGGED_MISTAKE_FILTER_VALUE,
  type MistakeOverviewPeriod,
  type MistakeTradeFilters,
} from '../../services/mistake/mistakeOverview';
import { DIRECTION_OPTIONS } from '../shared/filters/tradeChoiceLabels';
import {
  formatLocalDateString,
  parseLocalDateSafe,
} from '../../utils/dateUtils';
import { CascadingFilterMenu } from '../shared/filters/menu/CascadingFilterMenu';
import { FILTER_MENU_ICONS } from '../shared/filters/menu/filterMenuIcons';
import {
  checklistNode,
  type FilterMenuEntry,
} from '../shared/filters/menu/menuModel';

const tagKey = (tag: string) => tag.trim().toLowerCase();

const CUSTOM_VALUE = 'custom';
const ALL_VALUE = 'all';

function periodValue(period: MistakeOverviewPeriod): string {
  if (period.kind === 'all') return ALL_VALUE;
  if (period.kind === 'range') return CUSTOM_VALUE;
  return `${period.trades}`;
}

export function validMistakeTagFilters(
  availableTags: readonly string[],
  tags: readonly string[]
): string[] {
  const available = new Set(availableTags.map(tagKey));
  return tags.filter(
    (tag) => tag === UNTAGGED_MISTAKE_FILTER_VALUE || available.has(tagKey(tag))
  );
}

export function getAvailableMistakeTags(
  mistakes: ReadonlyArray<{ tags: readonly string[] }>
): string[] {
  const byKey = new Map<string, string>();
  for (const mistake of mistakes) {
    for (const tag of mistake.tags) {
      const key = tagKey(tag);
      if (key && !byKey.has(key)) byKey.set(key, tag.trim());
    }
  }
  return Array.from(byKey.values()).sort((a, b) => a.localeCompare(b));
}

interface MistakeOverviewFilterProps {
  app: App;
  availableTags: string[];
  selectedTags: string[];
  period: MistakeOverviewPeriod;
  windowDays: [string, string] | null;
  onTagsChange: (tags: string[]) => void;
  setupNames: readonly string[];
  tradeFilters: MistakeTradeFilters;
  onTradeFiltersChange: (filters: MistakeTradeFilters) => void;
  onPeriodChange: (period: MistakeOverviewPeriod) => void;
  onReset: () => void;
}

export const MistakeOverviewFilter: React.FC<MistakeOverviewFilterProps> = ({
  app,
  availableTags,
  selectedTags,
  period,
  windowDays,
  onTagsChange,
  setupNames,
  tradeFilters,
  onTradeFiltersChange,
  onPeriodChange,
  onReset,
}) => {
  const triggerLabelId = useId();

  const entries = useMemo<FilterMenuEntry[]>(() => {
    const tagOptions = [
      {
        value: UNTAGGED_MISTAKE_FILTER_VALUE,
        label: t('setups.view.overview.tag-filter.untagged'),
      },
      ...availableTags.map((tag) => ({ value: tag, label: tag })),
    ];
    const selectedKeys = new Set(selectedTags.map(tagKey));
    const selectedSetupKeys = new Set(tradeFilters.setups.map(tagKey));
    let customActivated = period.kind === 'range';
    const applyCustom = ([start, end]: [Date, Date]) => {
      customActivated = true;
      onPeriodChange({
        kind: 'range',
        range: {
          start: formatLocalDateString(start),
          end: formatLocalDateString(end),
        },
      });
    };
    const getInitialRange = (): [Date | null, Date | null] => {
      const days =
        period.kind === 'range'
          ? [period.range.start, period.range.end]
          : windowDays;
      if (!days) return [null, null];
      return [parseLocalDateSafe(days[0]), parseLocalDateSafe(days[1])];
    };
    return [
      checklistNode({
        id: 'window',
        label: t('mistakes.view.window.aria'),
        icon: FILTER_MENU_ICONS.period,
        singleChoice: true,
        options: [
          { value: ALL_VALUE, label: t('mistakes.view.overview.window.all') },
          ...MISTAKE_OVERVIEW_WINDOWS.map((option) => ({
            value: `${option}`,
            label: tPlural('mistakes.view.overview.window', option),
          })),
          {
            value: CUSTOM_VALUE,
            label: t('home.period.custom'),
            description:
              period.kind === 'range'
                ? `${period.range.start} – ${period.range.end}`
                : undefined,
          },
        ],
        selected: [periodValue(period)],
        appliedCount: period.kind === 'all' ? 0 : 1,
        optionChildren: new Map([
          [
            CUSTOM_VALUE,
            {
              kind: 'date-range',
              id: 'custom-range',
              label: t('home.period.custom'),
              getInitialRange,
              onActivate: () => {
                if (customActivated) return;
                const [start, end] = getInitialRange();
                if (start && end && start <= end) applyCustom([start, end]);
              },
              onApply: applyCustom,
            },
          ],
        ]),
        onToggle: (value) => {
          const option = MISTAKE_OVERVIEW_WINDOWS.find(
            (candidate) => `${candidate}` === value
          );
          if (value === ALL_VALUE) onPeriodChange({ kind: 'all' });
          else if (option) onPeriodChange({ kind: 'last', trades: option });
        },
        onClear: () => onPeriodChange(DEFAULT_MISTAKE_OVERVIEW_PERIOD),
      }),
      checklistNode({
        id: 'tags',
        label: t('mistakes.create.field.tags'),
        icon: FILTER_MENU_ICONS.tags,
        options: tagOptions,
        selected: tagOptions.flatMap((option) =>
          selectedKeys.has(tagKey(option.value)) ? [option.value] : []
        ),
        onToggle: (tag) => {
          const key = tagKey(tag);
          onTagsChange(
            selectedKeys.has(key)
              ? selectedTags.filter((selected) => tagKey(selected) !== key)
              : [...selectedTags, tag]
          );
        },
        onClear: () => onTagsChange([]),
      }),
      { kind: 'divider', id: 'divider-trades' },
      checklistNode({
        id: 'direction',
        label: t('filter.menu.direction'),
        icon: FILTER_MENU_ICONS.direction,
        options: DIRECTION_OPTIONS.map((option) => ({
          value: option.value,
          label: t(option.labelKey),
        })),
        selected: [...tradeFilters.sides],
        onToggle: (value) =>
          onTradeFiltersChange({
            ...tradeFilters,
            sides: MISTAKE_TRADE_SIDES.filter(
              (side) => (side === value) !== tradeFilters.sides.includes(side)
            ),
          }),
        onClear: () => onTradeFiltersChange({ ...tradeFilters, sides: [] }),
      }),
      checklistNode({
        id: 'setups',
        label: t('filter.menu.setups'),
        icon: FILTER_MENU_ICONS.setups,
        options: [
          ...setupNames.map((name) => ({ value: name, label: name })),
          {
            value: NO_SETUP_MISTAKE_FILTER_VALUE,
            label: t('filter.modal.no-setup'),
          },
        ],
        selected: [...setupNames, NO_SETUP_MISTAKE_FILTER_VALUE].filter(
          (name) => selectedSetupKeys.has(tagKey(name))
        ),
        onToggle: (value) =>
          onTradeFiltersChange({
            ...tradeFilters,
            setups: selectedSetupKeys.has(tagKey(value))
              ? tradeFilters.setups.filter(
                  (setup) => tagKey(setup) !== tagKey(value)
                )
              : [...tradeFilters.setups, value],
          }),
        onClear: () => onTradeFiltersChange({ ...tradeFilters, setups: [] }),
      }),
    ];
  }, [
    onTradeFiltersChange,
    setupNames,
    tradeFilters,
    availableTags,
    onPeriodChange,
    onTagsChange,
    period,
    selectedTags,
    windowDays,
  ]);

  return (
    <>
      <span id={triggerLabelId} className="journalit-entity-view__sr-only">
        {t('mistakes.view.filter.aria')}
      </span>
      <CascadingFilterMenu
        app={app}
        entries={entries}
        onReset={onReset}
        className="journalit-mistakes-filter-button"
        ariaLabelledBy={triggerLabelId}
      />
    </>
  );
};

MistakeOverviewFilter.displayName = 'MistakeOverviewFilter';
