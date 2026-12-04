import type { UnifiedFilters } from '../../components/shared/filters/types';

export function withMissedTradeType(filters: UnifiedFilters): UnifiedFilters {
  if (
    filters.tradeTypes.length === 0 ||
    filters.tradeTypes.includes('missed')
  ) {
    return filters;
  }
  return { ...filters, tradeTypes: [...filters.tradeTypes, 'missed'] };
}
