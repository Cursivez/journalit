import React, {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
} from 'react';
import { usePlugin } from '../../hooks/usePlugin';
import { useEventBus } from '../../hooks/useEventBus';
import { useDisplayFormatter } from '../../hooks/useDisplayPolicy';
import { useTradeLabelColorData } from '../../hooks/useTradeLabelColorData';
import { t } from '../../lang/helpers';
import { parseLocalDateSafe } from '../../utils/dateUtils';
import { PlanHeader } from '../trade/components/TradeHeader';
import {
  MetricCard,
  TradeMetricsGrid,
} from '../trade/components/TradeDetailsSection';
import { TradeImageSection } from '../trade/components/TradeImageSection';
import { TradeMetadataSection } from '../trade/components/TradeMetadataSection';
import { FileText } from '../shared/icons/ObsidianIcon';
import { resolveDefaultTradeTemplate } from '../../services/templates/defaultTradeTemplateMetadata';
import type { PlannedTradeService } from '../../services/plannedTrade/PlannedTradeService';
import {
  calculatePlanRiskReward,
  type PlanOutcome,
  type PlannedTrade,
} from '../../services/plannedTrade/plannedTradeModel';
import { PlanBar } from './PlanBar';
import { applyPlanOutcome } from './planOutcome';
import { startPlanLinkPick, unlinkPlanTrade } from './planLinkPick';
import { usePlanLevelText, usePlanRewardText } from './planDisplay';
import { usePlanLinkedTrades } from './usePlanLinkedTrades';

export function usePlannedTradeService(): PlannedTradeService | null {
  const plugin = usePlugin();
  const [service, setService] = useState<PlannedTradeService | null>(
    () => plugin?.serviceManager.getLoadedPlannedTradeService() ?? null
  );
  useEffect(() => {
    if (!plugin || service) return;
    let cancelled = false;
    void plugin.serviceManager.getPlannedTradeService().then((loaded) => {
      if (!cancelled) setService(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, [plugin, service]);
  return service;
}

function usePlannedTrade(path: string): {
  plan: PlannedTrade | null;
  service: PlannedTradeService | null;
} {
  const service = usePlannedTradeService();
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  useEventBus('planned-trade-data:changed', (payload) => {
    if (payload.filePaths === 'all' || payload.filePaths.includes(path)) {
      rerender();
    }
  });
  const plan = service?.getPlan(path) ?? null;
  return { plan, service };
}

const TriggerCard: React.FC<{ trigger: string }> = ({ trigger }) => (
  <div className="trade-main-content">
    <div className="thesis-section">
      <div className="thesis-section-header">
        <div className="thesis-section-title">
          <FileText size={17} />
          <span>{t('planned-trade.trigger')}</span>
        </div>
      </div>
      <div className="thesis-content journalit-plan-trigger">{trigger}</div>
    </div>
  </div>
);

const PlanMetrics: React.FC<{ plan: PlannedTrade }> = ({ plan }) => {
  const plugin = usePlugin();
  const { formatValue } = useDisplayFormatter();
  const { price, levels } = usePlanLevelText();
  const { rMultiple, reward, risk } = calculatePlanRiskReward(plan);
  const showR =
    plugin?.settings.trade.displayRMultiples === true || reward === undefined;
  const [firstTarget, ...laterTargets] = plan.takeProfits.filter(
    (target) => typeof target.price === 'number'
  );
  const cards = [
    <MetricCard
      key="entry"
      label={t('planned-trade.metric.entry')}
      value={price(plan.entryPrice)}
      subtitle={
        plan.positionSize !== undefined
          ? t('planned-trade.metric.size', {
              size: formatValue({
                kind: 'positionSize',
                value: plan.positionSize,
              }),
            })
          : undefined
      }
    />,
    <MetricCard
      key="stop"
      label={t('planned-trade.metric.stop')}
      value={levels(plan.stopLosses)}
    />,
    <MetricCard
      key="targets"
      label={t('planned-trade.metric.targets')}
      value={firstTarget ? levels([firstTarget], false) : price(undefined)}
      subtitle={
        laterTargets.length
          ? levels([firstTarget, ...laterTargets], true)
          : undefined
      }
    />,
    showR ? (
      <MetricCard
        key="r"
        label={t('planned-trade.metric.r')}
        value={formatValue({
          kind: 'rMultiple',
          value: rMultiple,
          fallback: '-',
        })}
        subtitle={t('planned-trade.metric.r-subtitle')}
      />
    ) : (
      <MetricCard
        key="reward"
        label={t('planned-trade.metric.reward')}
        value={formatValue({
          kind: 'money',
          value: reward,
          currencyCode: plan.currency,
          fallback: '-',
        })}
        subtitle={
          risk !== undefined
            ? t('planned-trade.metric.risking', {
                amount: formatValue({
                  kind: 'risk',
                  value: risk,
                  currencyCode: plan.currency,
                }),
              })
            : undefined
        }
      />
    ),
  ];
  return (
    <div className="trade-overview-section">
      <TradeMetricsGrid cards={cards} />
    </div>
  );
};

const PlanHeaderValue: React.FC<{ plan: PlannedTrade }> = ({ plan }) => {
  const rewardText = usePlanRewardText();
  const { text, isR } = rewardText(plan);
  if (!text) return null;
  return (
    <>
      <span className="trade-pnl-label">
        {isR ? t('planned-trade.metric.r') : t('planned-trade.metric.reward')}
      </span>
      <span className="journalit-plan-header-value">
        <span className="trade-pnl-primary">{text}</span>
      </span>
    </>
  );
};

function useMountedMarker(
  containerRef: React.RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    container.classList.add('trade-note-mounted');
    const parent = container.closest('.journalit-trade-view');
    parent?.classList.add('trade-note-mounted');
    parent?.removeAttribute('data-rendering-started-at');
    return () => {
      container.classList.remove('trade-note-mounted');
      parent?.classList.remove('trade-note-mounted');
    };
  }, [containerRef]);
}

export const PlannedTradeNote: React.FC<{
  filePath: string;
  onEditClick: (plan: PlannedTrade) => void;
}> = ({ filePath, onEditClick }) => {
  const plugin = usePlugin();
  const containerRef = useRef<HTMLDivElement>(null);
  useMountedMarker(containerRef);
  const { plan, service } = usePlannedTrade(filePath);
  const labelColors = useTradeLabelColorData(plugin);
  const linkedTrades = usePlanLinkedTrades(plan);
  const [pending, setPending] = useState(false);

  const handleOutcome = useCallback(
    async (outcome: PlanOutcome | 'open') => {
      if (!plugin || !service || !plan || pending) return;
      setPending(true);
      try {
        await applyPlanOutcome(plugin, service, plan, outcome);
      } finally {
        setPending(false);
      }
    },
    [pending, plan, plugin, service]
  );

  const handleUnlink = useCallback(
    async (tradePath: string) => {
      if (!plugin || pending) return;
      setPending(true);
      try {
        await unlinkPlanTrade(plugin, tradePath);
      } finally {
        setPending(false);
      }
    },
    [pending, plugin]
  );

  const handleAccountClick = useCallback(
    async (account: string) => {
      await plugin?.viewManager.openAccountPageView(account);
    },
    [plugin]
  );

  if (!plan || !plugin) {
    return (
      <div
        ref={containerRef}
        className="trade-note-container"
        data-file-path={filePath}
      />
    );
  }

  const date = parseLocalDateSafe(plan.date) ?? new Date();
  const template = resolveDefaultTradeTemplate(plugin);
  const edit = () => onEditClick(plan);
  return (
    <div
      ref={containerRef}
      className="trade-note-container journalit-plan-note"
      data-file-path={filePath}
    >
      <PlanHeader
        instrument={plan.instrument}
        direction={plan.direction}
        sourcePath={filePath}
        date={date}
        value={<PlanHeaderValue plan={plan} />}
        onEditClick={edit}
      />
      <PlanBar
        plan={plan}
        linkedTrades={linkedTrades}
        disabled={pending}
        onSelect={(outcome) => void handleOutcome(outcome)}
        onPickTrade={() => void startPlanLinkPick(plugin, plan)}
        onUnlink={(tradePath) => void handleUnlink(tradePath)}
      />
      <div className="trade-note-content">
        {plan.images.length > 0 && (
          <TradeImageSection
            images={plan.images}
            onEditClick={edit}
            sourcePath={filePath}
            layout={template.sections.images?.layout ?? 'carousel'}
          />
        )}
        <PlanMetrics plan={plan} />
        {plan.trigger && <TriggerCard trigger={plan.trigger} />}
        {(plan.account.length > 0 ||
          plan.setup.length > 0 ||
          plan.tags.length > 0) && (
          <TradeMetadataSection
            data={{
              account: plan.account,
              setup: plan.setup,
              tags: plan.tags,
            }}
            onAccountClick={handleAccountClick}
            config={template.sections.metadata}
            labelColors={labelColors}
          />
        )}
      </div>
    </div>
  );
};
