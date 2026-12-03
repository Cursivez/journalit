import { createContext, use } from 'react';
import { LabelColor } from '../types/labelColor';
import { normalizeEntityKey } from '../services/noteEntity/entityKey';
import { normalizeOptionKey } from '../utils/stringNormalization';

export interface TradeLabelColors {
  setups: Readonly<Record<string, LabelColor>>;
  mistakes: Readonly<Record<string, LabelColor>>;
  tags: Readonly<Record<string, LabelColor>>;
}

export function normalizeTradeTagColors(
  colors: Readonly<Record<string, LabelColor>>
): Record<string, LabelColor> {
  const normalized: Record<string, LabelColor> = {};
  for (const [label, color] of Object.entries(colors)) {
    normalized[normalizeOptionKey(label)] = color;
  }
  return normalized;
}

const EMPTY_TRADE_LABEL_COLORS: TradeLabelColors = {
  setups: {},
  mistakes: {},
  tags: {},
};

const TradeLabelColorContext = createContext<TradeLabelColors>(
  EMPTY_TRADE_LABEL_COLORS
);

export const TradeLabelColorProvider = TradeLabelColorContext.Provider;

export function useTradeLabelColors(): TradeLabelColors {
  return use(TradeLabelColorContext);
}

export function getSetupLabelColor(
  colors: Readonly<Record<string, LabelColor>>,
  label: string
): LabelColor | undefined {
  return colors[normalizeEntityKey(label)];
}

export function getTagLabelColor(
  colors: Readonly<Record<string, LabelColor>>,
  label: string
): LabelColor | undefined {
  return colors[normalizeOptionKey(label)];
}
