import React, { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import type JournalitPlugin from '../../main';
import { hasTranslation, t } from '../../lang/helpers';
import type {
  MistakeCalendarDay,
  MistakeDetail,
} from '../../services/mistake/mistakeDetail';
import { cssVars } from '../../styles/inlineStylePolicy';
import { calculateTooltipPosition } from '../shared/tooltipPosition';
import { formatTradingDay } from './mistakesViewModel';

const WEEK_WIDTH = 14;
const DAY_LABELS_WIDTH = 42;
const MONTH_ROW_PADDING = 32;

const HIT_LEVELS = [
  'var(--heatmap-loss-3)',
  'var(--heatmap-loss-4)',
  'var(--journalit-mistakes-heat-most)',
];

const WEEKDAY_KEYS = [
  'mistakes.view.detail.calendar.weekday.mon',
  'mistakes.view.detail.calendar.weekday.tue',
  'mistakes.view.detail.calendar.weekday.wed',
  'mistakes.view.detail.calendar.weekday.thu',
  'mistakes.view.detail.calendar.weekday.fri',
  'mistakes.view.detail.calendar.weekday.sat',
  'mistakes.view.detail.calendar.weekday.sun',
] as const;

function weeksThatFit(width: number): number {
  const fit = Math.floor((width - DAY_LABELS_WIDTH) / WEEK_WIDTH);
  if (fit >= 52) return 52;
  if (fit >= 26) return 26;
  if (fit >= 13) return 13;
  return Math.max(8, fit);
}

function rangeLabel(weeks: number): string {
  if (weeks >= 52) return t('mistakes.view.detail.calendar.range.year');
  if (weeks >= 26) return t('mistakes.view.detail.calendar.range.half');
  if (weeks >= 13) return t('mistakes.view.detail.calendar.range.quarter');
  return t('mistakes.view.detail.calendar.range.weeks', {
    count: String(weeks),
  });
}

function monthLabel(day: string): string {
  const key = `calendar.month.${new Date(`${day}T00:00:00Z`)
    .toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })
    .toLowerCase()}`;
  return hasTranslation(key) ? t(key) : '';
}

function cellColor(day: MistakeCalendarDay, today: string): string {
  if (day.day > today) return 'transparent';
  if (day.loggedInReview || day.missed > 0)
    return HIT_LEVELS[
      Math.min(Math.max(day.times + day.missed, 1), HIT_LEVELS.length) - 1
    ];
  if (day.trades === 0) return 'var(--heatmap-empty)';
  if (day.times === 0) return 'var(--journalit-mistakes-heat-clean)';
  return HIT_LEVELS[Math.min(day.times, HIT_LEVELS.length) - 1];
}

function tradeTip(day: MistakeCalendarDay): string | null {
  if (day.trades === 0) return null;
  if (day.times === 0)
    return day.trades === 1
      ? t('mistakes.view.detail.calendar.tip.clean.one')
      : t('mistakes.view.detail.calendar.tip.clean.other', {
          trades: String(day.trades),
        });
  return t('mistakes.view.detail.calendar.tip.hit', {
    times: String(day.times),
    trades: String(day.trades),
  });
}

function dayTip(day: MistakeCalendarDay): string {
  const parts = [
    tradeTip(day),
    day.missed === 0
      ? null
      : day.missed === 1
        ? t('mistakes.view.detail.calendar.tip.missed.one')
        : t('mistakes.view.detail.calendar.tip.missed.other', {
            count: String(day.missed),
          }),
    day.loggedInReview ? t('mistakes.view.detail.calendar.tip.review') : null,
  ].filter((part): part is string => part !== null);
  return parts.length > 0
    ? parts.join(' · ')
    : t('mistakes.view.detail.calendar.tip.none');
}

interface Hover {
  day: MistakeCalendarDay;
  rect: DOMRect;
}

const CalendarTip: React.FC<{ hover: Hover; today: string }> = ({
  hover,
  today,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ top: -9999, left: -9999 });
  useLayoutEffect(() => {
    if (!ref.current) return;
    setPosition(
      calculateTooltipPosition({
        triggerRect: hover.rect,
        tooltipRect: ref.current.getBoundingClientRect(),
        preferredPosition: 'top',
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
      })
    );
  }, [hover]);
  return createPortal(
    <div
      ref={ref}
      role="tooltip"
      className="journalit-tooltip journalit-tooltip--visible"
      style={cssVars({
        '--journalit-tooltip-top': `${position.top}px`,
        '--journalit-tooltip-left': `${position.left}px`,
      })}
    >
      <strong>{formatTradingDay(hover.day.day, today)}</strong>
      <br />
      {dayTip(hover.day)}
    </div>,
    window.activeDocument.body
  );
};

const CalendarGrid: React.FC<{
  detail: MistakeDetail;
  weeks: number;
  excludeWeekends: boolean;
  today: string;
}> = ({ detail, weeks, excludeWeekends, today }) => {
  const [hover, setHover] = useState<Hover | null>(null);
  const shown = detail.calendar.slice(-weeks * 7);
  const weekendTrades = shown.some(
    (day, index) =>
      index % 7 >= 5 && (day.trades > 0 || day.missed > 0 || day.loggedInReview)
  );
  const rows = excludeWeekends && !weekendTrades ? 5 : 7;
  const weekList = Array.from({ length: weeks }, (_, week) =>
    shown.slice(week * 7, week * 7 + rows)
  );
  const byDay = new Map(shown.map((day) => [day.day, day]));
  const traded = weekList
    .flat()
    .filter((day) => day.trades > 0 || day.missed > 0 || day.loggedInReview);
  const hit = traded.filter(
    (day) => day.times > 0 || day.missed > 0 || day.loggedInReview
  );
  const months: Array<{ key: string; label: string; weeks: number }> = [];
  for (const week of weekList) {
    const key = week[0].day.slice(0, 7);
    const last = months[months.length - 1];
    if (last?.key === key) last.weeks += 1;
    else months.push({ key, label: monthLabel(week[0].day), weeks: 1 });
  }
  const dayLabels = [
    t('calendar.day.mon'),
    '',
    t('calendar.day.wed'),
    '',
    t('calendar.day.fri'),
    '',
    t('calendar.day.sun'),
  ].slice(0, rows);
  const standout = detail.weekdayStandout;

  const onMouseOver = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.nativeEvent.targetNode;
    const cell = target?.instanceOf(Element)
      ? target.closest<HTMLElement>('[data-day]')
      : null;
    const day = cell?.dataset.day ? byDay.get(cell.dataset.day) : undefined;
    if (!cell || !day || day.day > today) {
      setHover(null);
      return;
    }
    if (hover?.day.day !== day.day)
      setHover({ day, rect: cell.getBoundingClientRect() });
  };

  return (
    <div className="journalit-mistakes-heat">
      <div className="contributions-heatmap heatmap-container journalit-mistakes-heat__map">
        <div
          className="heatmap-month-row"
          style={cssVars({
            '--heatmap-max-width': `${weeks * WEEK_WIDTH + MONTH_ROW_PADDING}px`,
          })}
        >
          {months.map((month) => (
            <div
              key={month.key}
              className="heatmap-month-label"
              style={cssVars({
                '--heatmap-month-width': `${month.weeks * WEEK_WIDTH}px`,
              })}
            >
              {month.weeks >= 2 ? month.label : ''}
            </div>
          ))}
        </div>
        <div className="heatmap-grid">
          <div className="heatmap-days" aria-hidden="true">
            {dayLabels.map((label, index) =>
              label ? (
                <div key={index} className="heatmap-day-label">
                  {label}
                </div>
              ) : (
                <div key={index} className="heatmap-day-spacer" />
              )
            )}
          </div>
          <div
            className="heatmap-weeks"
            aria-hidden="true"
            onMouseOver={onMouseOver}
            onMouseLeave={() => setHover(null)}
          >
            {weekList.map((week) => (
              <div key={week[0].day} className="heatmap-week">
                {week.map((day) => (
                  <div
                    key={day.day}
                    data-day={day.day}
                    className="heatmap-cell"
                    style={cssVars({
                      '--heatmap-cell-bg': cellColor(day, today),
                    })}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="journalit-mistakes-heat__foot">
        <div className="journalit-mistakes-heat__summary">
          <span>
            {t('mistakes.view.detail.calendar.summary', {
              hit: String(hit.length),
              traded: String(traded.length),
            })}
          </span>
          <span className="journalit-entity-page__faint">
            {standout
              ? t('mistakes.view.detail.calendar.weekday', {
                  weekday: t(WEEKDAY_KEYS[standout.weekday]),
                  times: String(standout.times),
                  trades: String(standout.trades),
                })
              : t('mistakes.view.detail.calendar.weekday.none')}
          </span>
        </div>
        <div className="contributions-heatmap journalit-mistakes-heat__legend">
          <div className="heatmap-legend-cells">
            <div className="heatmap-legend-cell heatmap-legend-cell--empty" />
          </div>
          <span className="heatmap-legend">
            {t('mistakes.view.detail.calendar.legend.none')}
          </span>
          <div className="heatmap-legend-cells">
            <div className="heatmap-legend-cell journalit-mistakes-heat__legend-clean" />
          </div>
          <span className="heatmap-legend">
            {t('mistakes.view.detail.calendar.legend.clean')}
          </span>
          <span className="heatmap-legend">{t('calendar.legend.less')}</span>
          <div className="heatmap-legend-cells">
            {HIT_LEVELS.map((color) => (
              <div
                key={color}
                className="heatmap-legend-cell journalit-mistakes-heat__legend-hit"
                style={cssVars({ '--heatmap-cell-bg': color })}
              />
            ))}
          </div>
          <span className="heatmap-legend">{t('calendar.legend.more')}</span>
        </div>
      </div>
      {hover ? <CalendarTip hover={hover} today={today} /> : null}
    </div>
  );
};

export const MistakeCalendar: React.FC<{
  plugin: JournalitPlugin;
  detail: MistakeDetail;
  today: string;
}> = ({ plugin, detail, today }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [weeks, setWeeks] = useState<number | null>(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () =>
      setWeeks(weeksThatFit(element.getBoundingClientRect().width));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="journalit-entity-page__section journalit-mistakes-detail__section--calendar">
      <div className="journalit-entity-page__head">
        <h3 className="journalit-entity-page__title">
          {t('mistakes.view.detail.calendar.title')}
        </h3>
        {weeks === null ? null : (
          <span className="journalit-entity-page__faint">
            {rangeLabel(weeks)}
          </span>
        )}
      </div>
      <div ref={ref} className="journalit-mistakes-heat__measure">
        {weeks === null ? null : (
          <CalendarGrid
            detail={detail}
            weeks={weeks}
            excludeWeekends={plugin.settings.trade.skipWeekends}
            today={today}
          />
        )}
      </div>
    </section>
  );
};

MistakeCalendar.displayName = 'MistakeCalendar';
