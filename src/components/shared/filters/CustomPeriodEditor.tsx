import React, { useMemo, useState } from 'react';
import { t, tPlural } from '../../../lang/helpers';
import type { DatePickerSurface } from '../../core/useDateTimePicker';
import { DropdownSelect } from '../DropdownSelect';
import { SegmentedControl } from '../SegmentedControl';
import { DateRangeEditor } from './DateRangeEditor';
import {
  RECENT_PERIOD_MAX_COUNT,
  RECENT_PERIOD_UNITS,
  type RecentPeriod,
  type RecentPeriodUnit,
} from './recentPeriod';

const DEFAULT_RECENT_PERIOD: RecentPeriod = {
  unit: 'sessions',
  count: 20,
};
const RECENT_UNIT_LABELS: Record<RecentPeriodUnit, () => string> = {
  sessions: () => t('dashboard.filter.date.recent.unit.sessions'),
  trades: () => t('dashboard.filter.date.recent.unit.trades'),
  days: () => t('dashboard.filter.date.recent.unit.days'),
};

const RECENT_UNIT_HINTS: Record<RecentPeriodUnit, () => string> = {
  sessions: () => t('dashboard.filter.date.recent.hint.sessions'),
  trades: () => t('dashboard.filter.date.recent.hint.trades'),
  days: () => t('dashboard.filter.date.recent.hint.days'),
};

const RECENT_UNIT_LEADS: Record<RecentPeriodUnit, () => string> = {
  sessions: () => t('dashboard.filter.date.recent.last.sessions'),
  trades: () => t('dashboard.filter.date.recent.last.trades'),
  days: () => t('dashboard.filter.date.recent.last.days'),
};

const RECENT_PERIOD_LABELS: Record<
  RecentPeriodUnit,
  (count: number) => string
> = {
  sessions: (count) =>
    tPlural('dashboard.filter.date.recent.label.sessions', count),
  trades: (count) =>
    tPlural('dashboard.filter.date.recent.label.trades', count),
  days: (count) => tPlural('dashboard.filter.date.recent.label.days', count),
};

export const formatRecentPeriodLabel = (period: RecentPeriod): string =>
  RECENT_PERIOD_LABELS[period.unit](period.count);

type CustomPeriodTab = 'dates' | 'recent';
const RecentPeriodEditor: React.FC<{
  period: RecentPeriod;
  onChange: (period: RecentPeriod) => void;
}> = ({ period, onChange }) => {
  const [countDraft, setCountDraft] = useState<string | null>(null);
  const unitOptions = useMemo(
    () =>
      RECENT_PERIOD_UNITS.map((unit) => ({
        value: unit,
        label: RECENT_UNIT_LABELS[unit](),
        description: RECENT_UNIT_HINTS[unit](),
      })),
    []
  );
  return (
    <div className="journalit-dashboard-recent-period">
      <span className="journalit-dashboard-recent-period__label">
        {RECENT_UNIT_LEADS[period.unit]()}
      </span>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={RECENT_PERIOD_MAX_COUNT}
        step={1}
        className="journalit-dashboard-recent-period__count"
        aria-label={t('dashboard.filter.date.recent.count')}
        value={countDraft ?? String(period.count)}
        onChange={(event) => {
          const text = event.target.value;
          const count = Number(text);
          if (
            Number.isInteger(count) &&
            count >= 1 &&
            count <= RECENT_PERIOD_MAX_COUNT
          ) {
            setCountDraft(null);
            if (count !== period.count) onChange({ ...period, count });
          } else {
            setCountDraft(text);
          }
        }}
        onBlur={() => setCountDraft(null)}
      />
      <DropdownSelect
        className="journalit-dashboard-recent-period__unit"
        value={period.unit}
        options={unitOptions}
        onChange={(unit) => {
          const next = RECENT_PERIOD_UNITS.find((value) => value === unit);
          if (next && next !== period.unit) onChange({ ...period, unit: next });
        }}
        ariaLabel={t('dashboard.filter.date.recent.unit')}
        menuWidth="content"
        showOptionTooltips={false}
      />
    </div>
  );
};

type DateRange = [Date | null, Date | null];

type CustomPeriodEditorProps = {
  initialRange: DateRange;
  recentPeriod: RecentPeriod | undefined;
  onRecentPeriodChange: (period: RecentPeriod) => void;
  onPickerOpen?: (surface: DatePickerSurface) => void;
  onPickerClose?: () => void;
} & (
  | { policy: 'bounded'; onRangeChange: (range: [Date, Date]) => void }
  | { policy: 'open-ended'; onRangeChange: (range: DateRange) => void }
);

export const CustomPeriodEditor: React.FC<CustomPeriodEditorProps> = (
  props
) => {
  const { recentPeriod, onRecentPeriodChange } = props;
  const [tab, setTab] = useState<CustomPeriodTab>(
    recentPeriod ? 'recent' : 'dates'
  );
  return (
    <>
      <SegmentedControl<CustomPeriodTab>
        className="journalit-dashboard-custom-date-tabs"
        options={[
          { value: 'dates', label: t('dashboard.filter.date.tab.dates') },
          { value: 'recent', label: t('dashboard.filter.date.tab.recent') },
        ]}
        value={tab}
        onChange={(next) => {
          setTab(next);
          if (next === 'recent' && !recentPeriod) {
            onRecentPeriodChange(DEFAULT_RECENT_PERIOD);
          }
        }}
        size="small"
        fullWidth
        groupRole="radiogroup"
        ariaLabel={t('dashboard.filter.date.tab.label')}
      />
      {tab === 'recent' ? (
        <RecentPeriodEditor
          period={recentPeriod ?? DEFAULT_RECENT_PERIOD}
          onChange={onRecentPeriodChange}
        />
      ) : props.policy === 'bounded' ? (
        <DateRangeEditor
          initialRange={props.initialRange}
          policy="bounded"
          onChange={props.onRangeChange}
          onPickerOpen={props.onPickerOpen}
          onPickerClose={props.onPickerClose}
        />
      ) : (
        <DateRangeEditor
          initialRange={props.initialRange}
          policy="open-ended"
          onChange={props.onRangeChange}
          onPickerOpen={props.onPickerOpen}
          onPickerClose={props.onPickerClose}
        />
      )}
    </>
  );
};
