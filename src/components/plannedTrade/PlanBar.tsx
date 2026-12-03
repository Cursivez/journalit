import React from 'react';
import { usePlugin } from '../../hooks/usePlugin';
import { useDisplayFormatter } from '../../hooks/useDisplayPolicy';
import { t } from '../../lang/helpers';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  CircleDotDashed,
  ExternalLink,
  ListFilter,
  X,
  XCircle,
} from '../shared/icons/ObsidianIcon';
import type { PlanLinkedTrade } from '../../services/plannedTrade/PlannedTradeService';
import type {
  PlanOutcome,
  PlanStatus,
  PlannedTrade,
} from '../../services/plannedTrade/plannedTradeModel';
import { PLAN_OUTCOMES } from './planDisplay';
import { planStatusLabel } from '../../services/plannedTrade/planStatusLabel';

const ICON_SIZE = 13;

export const PlanStatusIcon: React.FC<{
  status: PlanStatus;
  size?: number;
}> = ({ status, size = ICON_SIZE }) => {
  switch (status) {
    case 'open':
      return <CircleDotDashed size={size} />;
    case 'taken':
      return <CheckCircle2 size={size} />;
    case 'missed':
      return <AlertTriangle size={size} />;
    case 'not-triggered':
      return <XCircle size={size} />;
    case 'cancelled':
      return <Ban size={size} />;
  }
};

const PlanLinkedTradeChip: React.FC<{
  trade: PlanLinkedTrade;
  disabled?: boolean;
  onUnlink: (tradePath: string) => void;
}> = ({ trade, disabled, onUnlink }) => {
  const plugin = usePlugin();
  const { formatValue } = useDisplayFormatter();
  const result =
    trade.pnl !== undefined
      ? formatValue({
          kind: 'pnl',
          value: trade.pnl,
          currencyCode: trade.currency,
          rMultiple: trade.rMultiple ?? null,
          signed: true,
          fallback: '',
        })
      : '';
  return (
    <span className="journalit-plan-link">
      <Button
        variant="plain"
        size="small"
        className="journalit-plan-link__name"
        onClick={() => void plugin?.openFile(trade.path, false)}
      >
        <ExternalLink size={11} />
        {trade.basename}
      </Button>
      {trade.kind === 'missed' && (
        <span className="journalit-plan-muted">
          {t('planned-trade.linked.missed')}
        </span>
      )}
      {result && <span className="journalit-plan-link__result">{result}</span>}
      <IconButton
        ariaLabel={t('planned-trade.unlink-trade', { trade: trade.basename })}
        className="journalit-plan-link__unlink"
        disabled={disabled}
        onClick={() => onUnlink(trade.path)}
      >
        <X size={12} />
      </IconButton>
    </span>
  );
};

export const PlanBar: React.FC<{
  plan: PlannedTrade;
  linkedTrades: readonly PlanLinkedTrade[];
  disabled?: boolean;
  onSelect: (outcome: PlanOutcome | 'open') => void;
  onPickTrade: () => void;
  onUnlink: (tradePath: string) => void;
}> = ({ plan, linkedTrades, disabled, onSelect, onPickTrade, onUnlink }) => {
  const chips = linkedTrades.map((trade) => (
    <PlanLinkedTradeChip
      key={trade.path}
      trade={trade}
      disabled={disabled}
      onUnlink={onUnlink}
    />
  ));
  return (
    <div className="journalit-plan-bar">
      {plan.status === 'open' ? (
        <>
          <span className="journalit-plan-status journalit-plan-status--open">
            <PlanStatusIcon status="open" />
            {t('planned-trade.no-outcome')}
          </span>
          {linkedTrades.length > 0 && (
            <span className="journalit-plan-links">{chips}</span>
          )}
          <span className="journalit-plan-spacer" />
          <div className="journalit-plan-outcomes">
            {PLAN_OUTCOMES.map((outcome) => (
              <Button
                key={outcome}
                variant="secondary"
                size="small"
                disabled={disabled}
                onClick={() => onSelect(outcome)}
              >
                <PlanStatusIcon status={outcome} />
                {planStatusLabel(outcome)}
              </Button>
            ))}
          </div>
        </>
      ) : (
        <>
          <span
            className={`journalit-plan-status journalit-plan-status--${plan.status}`}
          >
            <PlanStatusIcon status={plan.status} />
            {planStatusLabel(plan.status)}
          </span>
          {linkedTrades.length > 0 ? (
            <span className="journalit-plan-links">{chips}</span>
          ) : plan.status === 'taken' ? (
            <Button
              variant="plain"
              size="small"
              disabled={disabled}
              onClick={onPickTrade}
            >
              <ListFilter size={13} />
              {t('planned-trade.pick-in-trade-log')}
            </Button>
          ) : null}
          <span className="journalit-plan-spacer" />
          <Button
            variant="plain"
            size="small"
            disabled={disabled}
            onClick={() => onSelect('open')}
          >
            {t('planned-trade.reopen')}
          </Button>
        </>
      )}
    </div>
  );
};
