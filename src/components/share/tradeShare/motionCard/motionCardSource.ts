
import { t } from '../../../../lang/helpers';
import type { TradeVerification } from '../../../../services/tradeSync/tradeVerification';
import type { TradeVerificationAccount } from '../../../../services/tradeSync/types';
import type { TradeSharePnlMode } from '../tradeShareModel';
import type { Lang } from '../../../../lang/locale/en';

export type MotionCardSource =
  | { kind: 'verified'; label: string; account: string }
  | { kind: 'note'; text: string }
  | null;

const BROKER_LABELS: Record<string, keyof Lang> = {
  TRADOVATE: 'trade-sync.source.tradovate',
  CTRADER: 'trade-sync.source.ctrader',
  RITHMIC: 'trade-sync.source.rithmic',
  HYPERLIQUID: 'trade-sync.source.hyperliquid',
  METATRADER: 'trade-sync.source.metatrader',
};

export function verifiedBrokerName(broker: string): string {
  const labelKey = BROKER_LABELS[broker.toUpperCase()];
  return labelKey ? t(labelKey) : broker;
}

function accountLine(
  broker: string,
  account: TradeVerificationAccount | null
): string {
  if (account?.type === 'prop_firm') {
    return account.propFirm ?? t('share.motion.prop-firm');
  }
  const name = verifiedBrokerName(broker);
  if (account === null) return name;
  return `${name} · ${t(
    account.type === 'sim' ? 'share.motion.sim' : 'share.motion.live'
  )}`;
}

export function buildMotionCardSource({
  verification,
  pnlMode,
  isClosed,
  masked,
}: {
  verification: TradeVerification | null;
  pnlMode: TradeSharePnlMode;
  isClosed: boolean;
  masked: boolean;
}): MotionCardSource {
  if (masked || verification === null) return null;
  switch (verification.state) {
    case 'unavailable':
      return null;
    case 'manual':
    case 'edited':
      return { kind: 'note', text: t('share.motion.self-reported') };
    case 'imported':
      return { kind: 'note', text: t('share.motion.imported') };
    case 'verified': {
      const account = accountLine(verification.broker, verification.account);
      
      
      return pnlMode === 'currency' && isClosed
        ? { kind: 'verified', label: t('share.motion.verified'), account }
        : { kind: 'note', text: account };
    }
  }
}
