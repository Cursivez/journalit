import { t } from '../../lang/helpers';

export function getOccurredAgoLabel(
  unitsAgo: number,
  usesDayUnits: boolean
): string {
  if (usesDayUnits) {
    return unitsAgo === 0
      ? t('mistakes.view.ago.days.zero')
      : unitsAgo === 1
        ? t('mistakes.view.ago.days.one')
        : t('mistakes.view.ago.days.other', { count: String(unitsAgo) });
  }
  return unitsAgo === 0
    ? t('mistakes.view.ago.trades.zero')
    : unitsAgo === 1
      ? t('mistakes.view.ago.trades.one')
      : t('mistakes.view.ago.trades.other', { count: String(unitsAgo) });
}

function parseTradingDay(day: string): Date {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, date));
}

export function formatTradingDay(day: string, today: string): string {
  return parseTradingDay(day).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: day.slice(0, 4) === today.slice(0, 4) ? undefined : 'numeric',
    timeZone: 'UTC',
  });
}
