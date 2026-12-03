import { MISTAKES_VIEW_TYPE } from '../views/MistakesView';
import { t } from '../lang/helpers';
import { GuideRegistry } from './GuideRegistry';
import {
  MISTAKES_CHART_TARGET_ID,
  MISTAKES_COST_LIST_TARGET_ID,
  MISTAKES_COUNT_CONTEXT_KEY,
  MISTAKES_CREATE_BUTTON_TARGET_ID,
  MISTAKES_FILTER_TARGET_ID,
  MISTAKES_MAIN_GUIDE_ID,
  MISTAKES_SWITCHER_TARGET_ID,
  MISTAKES_TILES_TARGET_ID,
} from './mistakesGuideIds';

const HAS_MISTAKE_CONTEXT = {
  key: MISTAKES_COUNT_CONTEXT_KEY,
  minNumber: 1,
};

const EMPTY_CONTEXT = {
  key: MISTAKES_COUNT_CONTEXT_KEY,
  equals: 0,
};

export function registerMistakesMainGuide(guideRegistry: GuideRegistry): void {
  guideRegistry.registerGuide({
    id: MISTAKES_MAIN_GUIDE_ID,
    viewType: MISTAKES_VIEW_TYPE,
    version: 1,
    autoShow: true,
    priority: 100,
    resolvedByView: true,
    initialStepId: 'intro',
    steps: [
      {
        id: 'intro',
        title: t('mistakes.guide.intro.title'),
        description: t('mistakes.guide.intro.description'),
        progression: 'manual',
        placement: 'center',
      },
      {
        id: 'switcher',
        title: t('mistakes.guide.switcher.title'),
        description: t('mistakes.guide.switcher.description'),
        progression: 'manual',
        targetId: MISTAKES_SWITCHER_TARGET_ID,
      },
      {
        id: 'create-mistake',
        title: t('mistakes.guide.create.title'),
        description: t('mistakes.guide.create.description'),
        progression: 'manual',
        targetId: MISTAKES_CREATE_BUTTON_TARGET_ID,
        requiredContext: EMPTY_CONTEXT,
      },
      {
        id: 'filter',
        title: t('mistakes.guide.filter.title'),
        description: t('mistakes.guide.filter.description'),
        progression: 'manual',
        targetId: MISTAKES_FILTER_TARGET_ID,
        requiredContext: HAS_MISTAKE_CONTEXT,
      },
      {
        id: 'tiles',
        title: t('mistakes.guide.tiles.title'),
        description: t('mistakes.guide.tiles.description'),
        progression: 'manual',
        targetId: MISTAKES_TILES_TARGET_ID,
        requiredContext: HAS_MISTAKE_CONTEXT,
      },
      {
        id: 'chart',
        title: t('mistakes.guide.chart.title'),
        description: t('mistakes.guide.chart.description'),
        progression: 'manual',
        targetId: MISTAKES_CHART_TARGET_ID,
        highlightPadding: 12,
        skipIfTargetMissing: true,
        requiredContext: HAS_MISTAKE_CONTEXT,
      },
      {
        id: 'cost-list',
        title: t('mistakes.guide.cost-list.title'),
        description: t('mistakes.guide.cost-list.description'),
        progression: 'manual',
        targetId: MISTAKES_COST_LIST_TARGET_ID,
        requiredContext: HAS_MISTAKE_CONTEXT,
      },
    ],
  });
}
