import type { HomePeriod } from '../../../../settings/types';
import type { HomePeriodSelection } from '../../../../settings/homePeriod';
import { formatLocalDateString } from '../../../../utils/dateUtils';
import { t } from '../../../../lang/helpers';
import type { RecentPeriod } from '../recentPeriod';
import { formatRecentPeriodLabel } from '../CustomPeriodEditor';
import { FILTER_MENU_ICONS } from './filterMenuIcons';
import { type FilterMenuValuesNode, checklistNode } from './menuModel';

const PERIOD_FILTER_PERIODS: readonly HomePeriod[] = [
  'week',
  'month',
  'quarter',
  'year',
  'lifetime',
  'custom',
];

const periodFilterLabels = (): Record<HomePeriod, string> => ({
  week: t('home.period.week'),
  custom: t('home.period.custom'),
  month: t('home.period.month'),
  quarter: t('home.period.quarter'),
  year: t('home.period.year'),
  lifetime: t('home.period.lifetime'),
});

export function periodFilterNode({
  selection,
  defaultPeriod,
  getPeriodDateRange,
  onChange,
}: {
  selection: HomePeriodSelection;
  defaultPeriod: Exclude<HomePeriod, 'custom'>;
  getPeriodDateRange: () => [Date | null, Date | null];
  onChange: (selection: HomePeriodSelection) => void | Promise<void>;
}): FilterMenuValuesNode {
  const labels = periodFilterLabels();
  const customRecent = 'recent' in selection ? selection.recent : undefined;
  const customRange = 'range' in selection ? selection.range : undefined;
  let customActivated = selection.period === 'custom';
  const applyCustom = ([start, end]: [Date, Date]) => {
    customActivated = true;
    void onChange({
      period: 'custom',
      range: {
        start: formatLocalDateString(start),
        end: formatLocalDateString(end),
      },
    });
  };
  return checklistNode({
    id: 'period',
    label: t('home.filters.period'),
    icon: FILTER_MENU_ICONS.period,
    singleChoice: true,
    options: PERIOD_FILTER_PERIODS.map((period) => ({
      value: period,
      label: labels[period],
      description:
        period !== 'custom'
          ? undefined
          : customRecent
            ? formatRecentPeriodLabel(customRecent)
            : customRange
              ? `${customRange.start} – ${customRange.end}`
              : undefined,
    })),
    selected: [selection.period],
    appliedCount: selection.period === defaultPeriod ? 0 : 1,
    optionChildren: new Map([
      [
        'custom',
        {
          kind: 'date-range',
          id: 'custom-range',
          label: labels.custom,
          getInitialRange: getPeriodDateRange,
          onActivate: () => {
            if (customActivated) return;
            const [start, end] = getPeriodDateRange();
            if (start && end && start <= end) applyCustom([start, end]);
          },
          onApply: applyCustom,
          recent: {
            current: customRecent,
            onApply: (recent: RecentPeriod) => {
              customActivated = true;
              void onChange({ period: 'custom', recent });
            },
          },
        },
      ],
    ]),
    onToggle: (value) => {
      const period = PERIOD_FILTER_PERIODS.find(
        (candidate) => candidate === value
      );
      if (period && period !== 'custom') void onChange({ period });
    },
    onClear: () => void onChange({ period: defaultPeriod }),
  });
}
