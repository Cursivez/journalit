import type { TradeFormInputMode } from '../../../settings/types';
import { isTradeOpenWithContext } from '../../../utils/tradeStatusUtils';
import type { TradeFormData } from './types';

export type DirectResultStatus = 'OPEN' | 'CLOSED';

export const canChooseDirectResultStatus = (
  data: Partial<TradeFormData>,
  inputMode: TradeFormInputMode | undefined
): boolean =>
  inputMode === 'pnl-risk' &&
  data.useDirectPnLInput === true &&
  data.isMissedTrade !== true &&
  data.isBacktestTrade !== true &&
  data.backendTradeId === undefined &&
  !(
    typeof data.canonicalTradeId === 'string' &&
    data.canonicalTradeId.trim().length > 0
  ) &&
  data.tradeStatus !== 'CANCELLED' &&
  data.tradeStatus !== 'PARTIALLY_CLOSED';

export const isOpenDirectResultTrade = (
  data: Partial<TradeFormData>,
  inputMode: TradeFormInputMode | undefined
): boolean =>
  canChooseDirectResultStatus(data, inputMode) && data.tradeStatus === 'OPEN';

export const directResultStatusOf = (
  data: Partial<TradeFormData>,
  inputMode: TradeFormInputMode | undefined
): DirectResultStatus =>
  isOpenDirectResultTrade(data, inputMode) ? 'OPEN' : 'CLOSED';

export const withoutDirectResult = (
  data: Partial<TradeFormData>
): Partial<TradeFormData> => ({
  ...data,
  directPnL: undefined,
  exitTime: undefined,
  exitPrice: undefined,
  exits: [],
});

export const isOpenTradeFormData = (data: Partial<TradeFormData>): boolean =>
  (data.tradeStatus === 'OPEN' ||
    data.backendTradeId !== undefined ||
    typeof data.filePath === 'string' ||
    (data.entries ?? []).some(
      (entry) =>
        (entry.price !== undefined && entry.price !== null) ||
        (entry.size !== undefined && entry.size !== null)
    ) ||
    data.entryPrice !== undefined ||
    data.positionSize !== undefined) &&
  isTradeOpenWithContext({
    tradeStatus: data.tradeStatus,
    exitTime: data.exitTime,
    exitPrice: data.exitPrice,
    pnl: data._originalPnlWasNull ? null : data.pnl,
    useDirectPnLInput: data.useDirectPnLInput,
    exits: data.exits,
    entries: data.entries,
  });

export const startsAsOpenPriceTrade = (
  startingData: Partial<TradeFormData>,
  layoutInputMode: TradeFormInputMode | undefined
): boolean =>
  isOpenTradeFormData(startingData) &&
  !isOpenDirectResultTrade(startingData, layoutInputMode);
