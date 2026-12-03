import { t } from '../../lang/helpers';

export { DEFAULT_HOME_WIDGETS } from './defaultHomeLayout';

export type HomeWidgetCategory = 'performance' | 'accounts' | 'workflow';

export interface HomeWidgetDefinition {
  id: string;
  name: string;
  description: string;
  category: HomeWidgetCategory;
  minSize: { w: number; h: number };
  defaultSize: { w: number; h: number };
  maxSize?: { w: number; h: number };
  configurable?: boolean;
}

export const AVAILABLE_HOME_WIDGETS: HomeWidgetDefinition[] = [
  {
    id: 'recentItems',
    name: t('home.widget.recent-items.name'),
    description: t('home.widget.recent-items.description'),
    category: 'workflow',
    minSize: { w: 6, h: 4 },
    defaultSize: { w: 8, h: 5 },
  },
  {
    id: 'yearHeatmap',
    name: t('home.widget.year-heatmap.name'),
    description: t('home.widget.year-heatmap.description'),
    category: 'performance',
    minSize: { w: 12, h: 4 },
    defaultSize: { w: 16, h: 5 },
  },
  {
    id: 'gettingStarted',
    name: t('home.widget.getting-started.name'),
    description: t('home.widget.getting-started.description'),
    category: 'workflow',
    minSize: { w: 8, h: 5 },
    defaultSize: { w: 12, h: 6 },
  },
  {
    id: 'weeklySummary',
    name: t('home.widget.weekly-summary.name'),
    description: t('home.widget.weekly-summary.description'),
    category: 'performance',
    minSize: { w: 10, h: 5 },
    defaultSize: { w: 12, h: 7 },
  },
  {
    id: 'keyEvents',
    name: t('home.widget.key-events.name'),
    description: t('home.widget.key-events.description'),
    category: 'workflow',
    minSize: { w: 6, h: 4 },
    defaultSize: { w: 8, h: 6 },
  },
  {
    id: 'positionSize',
    name: t('home.widget.position-size.name'),
    description: t('home.widget.position-size.description'),
    category: 'workflow',
    minSize: { w: 8, h: 5 },
    defaultSize: { w: 10, h: 6 },
  },
  {
    id: 'embeddedNote',
    name: t('home.widget.embedded-note.name'),
    description: t('home.widget.embedded-note.description'),
    category: 'workflow',
    minSize: { w: 6, h: 4 },
    defaultSize: { w: 12, h: 6 },
    configurable: true,
  },
  {
    id: 'currentStreak',
    name: t('home.widget.current-streak.name'),
    description: t('home.widget.current-streak.description'),
    category: 'performance',
    minSize: { w: 6, h: 4 },
    defaultSize: { w: 8, h: 5 },
    configurable: true,
  },
  {
    id: 'bestHours',
    name: t('home.widget.best-hours.name'),
    description: t('home.widget.best-hours.description'),
    category: 'performance',
    minSize: { w: 8, h: 5 },
    defaultSize: { w: 10, h: 6 },
  },
  {
    id: 'setupLeaderboard',
    name: t('home.widget.setup-leaderboard.name'),
    description: t('home.widget.setup-leaderboard.description'),
    category: 'performance',
    minSize: { w: 8, h: 5 },
    defaultSize: { w: 10, h: 6 },
    configurable: true,
  },
  {
    id: 'unreviewedTrades',
    name: t('home.widget.unreviewed-trades.name'),
    description: t('home.widget.unreviewed-trades.description'),
    category: 'workflow',
    minSize: { w: 6, h: 2 },
    defaultSize: { w: 8, h: 2 },
  },
  {
    id: 'goalsProgress',
    name: t('home.widget.goals-progress.name'),
    description: t('home.widget.goals-progress.description'),
    category: 'performance',
    minSize: { w: 8, h: 4 },
    defaultSize: { w: 10, h: 5 },
    configurable: true,
  },
  {
    id: 'tradingScore',
    name: t('home.widget.trading-score.name'),
    description: t('home.widget.trading-score.description'),
    category: 'performance',
    minSize: { w: 8, h: 5 },
    defaultSize: { w: 10, h: 6 },
  },
  {
    id: 'aum',
    name: t('home.widget.aum.name'),
    description: t('home.widget.aum.description'),
    category: 'accounts',
    minSize: { w: 6, h: 2 },
    defaultSize: { w: 8, h: 2 },
  },
  {
    id: 'drawdownMonitor',
    name: t('home.widget.drawdown-monitor.name'),
    description: t('home.widget.drawdown-monitor.description'),
    category: 'accounts',
    minSize: { w: 6, h: 3 },
    defaultSize: { w: 8, h: 4 },
  },
  {
    id: 'profitTarget',
    name: t('home.widget.profit-target-widget.name'),
    description: t('home.widget.profit-target-widget.description'),
    category: 'accounts',
    minSize: { w: 6, h: 3 },
    defaultSize: { w: 8, h: 4 },
  },
  {
    id: 'evalRoi',
    name: t('home.widget.eval-roi.name'),
    description: t('home.widget.eval-roi.description'),
    category: 'accounts',
    minSize: { w: 6, h: 3 },
    defaultSize: { w: 8, h: 3 },
  },
  {
    id: 'challengeAlerts',
    name: t('home.widget.challenge-alerts.name'),
    description: t('home.widget.challenge-alerts.description'),
    category: 'accounts',
    minSize: { w: 6, h: 2 },
    defaultSize: { w: 8, h: 3 },
  },
  {
    id: 'mistakesCleanTrades',
    name: t('home.widget.mistakes-clean.name'),
    description: t('home.widget.mistakes-clean.description'),
    category: 'performance',
    minSize: { w: 6, h: 4 },
    defaultSize: { w: 8, h: 4 },
  },
];

export const DIRECT_CONFIGURABLE_HOME_WIDGET_IDS = [
  'setupLeaderboard',
] as const;

export const getHomeWidgetById = (
  id: string
): HomeWidgetDefinition | undefined => {
  const directMatch = AVAILABLE_HOME_WIDGETS.find((w) => w.id === id);
  if (directMatch) return directMatch;

  const dashIndex = id.indexOf('-');
  if (dashIndex > 0) {
    const baseId = id.substring(0, dashIndex);
    const baseWidget = AVAILABLE_HOME_WIDGETS.find((w) => w.id === baseId);
    if (baseWidget?.configurable) {
      return baseWidget;
    }
  }

  return undefined;
};
