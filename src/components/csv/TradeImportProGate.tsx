import React from 'react';
import { Lock } from '../shared/icons/ObsidianIcon';
import { t, tPlural } from '../../lang/helpers';
import { Button } from '../ui/Button';

interface TradeImportProGateProps {
  busy: boolean;
  importableCount: number;
  isCheckingEntitlement: boolean;
  isRefreshingStatus: boolean;
  onRefreshStatus: () => void;
  onUpgrade: () => void;
  trialEligible: boolean;
}

const TradeImportTrialOffer: React.FC<{
  disabled: boolean;
  importableCount: number;
  onStartTrial: () => void;
}> = ({ disabled, importableCount, onStartTrial }) => {
  const headingId = React.useId();
  return (
    <section
      className="journalit-trade-import-sync-suggestion journalit-trade-import-trial-offer"
      aria-labelledby={headingId}
    >
      <div className="journalit-trade-import-sync-suggestion__text">
        <strong id={headingId}>
          {tPlural('trade-import.trial-gate.title', importableCount)}
        </strong>
      </div>
      <Button
        variant="primary"
        size="small"
        className="journalit-trade-import-sync-suggestion__action"
        disabled={disabled}
        onClick={onStartTrial}
      >
        {t('trade-import.trial-gate.cta')}
      </Button>
    </section>
  );
};

export const TradeImportProGate: React.FC<TradeImportProGateProps> = ({
  busy,
  importableCount,
  isCheckingEntitlement,
  isRefreshingStatus,
  onRefreshStatus,
  onUpgrade,
  trialEligible,
}) => {
  const headingId = React.useId();
  const actionsDisabled = busy || isCheckingEntitlement || isRefreshingStatus;

  if (trialEligible) {
    return (
      <TradeImportTrialOffer
        disabled={actionsDisabled}
        importableCount={importableCount}
        onStartTrial={onUpgrade}
      />
    );
  }

  return (
    <section
      className="journalit-trade-import-pro-banner"
      aria-labelledby={headingId}
    >
      <Lock size={20} className="journalit-trade-import-pro-banner__icon" />
      <div className="journalit-trade-import-pro-banner__copy">
        <h3 id={headingId} className="journalit-trade-import-pro-banner__title">
          {tPlural('trade-import.pro-gate.title', importableCount)}
        </h3>
        <p className="journalit-trade-import-pro-banner__subtitle">
          {t('trade-import.pro-gate.subtitle')}
        </p>
      </div>
      <div className="journalit-trade-import-pro-banner__actions">
        <Button
          variant="primary"
          size="small"
          className="journalit-trade-import-gate-primary journalit-trade-import-pro-banner__primary"
          disabled={actionsDisabled}
          onClick={onUpgrade}
        >
          {t('trade-import.pro-gate.cta')}
        </Button>
        <button
          type="button"
          className="journalit-trade-import-pro-banner__secondary"
          disabled={actionsDisabled}
          aria-busy={isRefreshingStatus}
          onClick={onRefreshStatus}
        >
          {t('premium.gate.cta.refresh')}
        </button>
      </div>
    </section>
  );
};
