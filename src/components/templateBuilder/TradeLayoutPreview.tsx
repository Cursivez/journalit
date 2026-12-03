import React, { memo, useDeferredValue, useMemo } from 'react';
import { DisplayPolicyProvider } from '../../contexts/DisplayPolicyContext';
import type { PartialTradeFrontmatter } from '../../types/TradeFrontmatter';
import type {
  TradeTemplate,
  TradeTemplateAssetType,
} from '../../types/reviewV2';
import { TradeNote } from '../trade/TradeNote';
import { createSampleTradeCharts } from './tradeLayoutSampleCharts';

interface SampleInstrument {
  instrument: string;
  entryPrice: number;
  exitPrice: number;
  stopPrice: number;
  size: number;
  pnl: number;
}

const SAMPLE_INSTRUMENTS: Record<TradeTemplateAssetType, SampleInstrument> = {
  stock: {
    instrument: 'AAPL',
    entryPrice: 212.4,
    exitPrice: 218.9,
    stopPrice: 209.73,
    size: 150,
    pnl: 975,
  },
  options: {
    instrument: 'SPY',
    entryPrice: 3.2,
    exitPrice: 4.85,
    stopPrice: 2.53,
    size: 6,
    pnl: 990,
  },
  futures: {
    instrument: 'NQ',
    entryPrice: 21450,
    exitPrice: 21492.5,
    stopPrice: 21430,
    size: 1,
    pnl: 850,
  },
  forex: {
    instrument: 'EURUSD',
    entryPrice: 1.0842,
    exitPrice: 1.0901,
    stopPrice: 1.0802,
    size: 100000,
    pnl: 590,
  },
  crypto: {
    instrument: 'BTCUSD',
    entryPrice: 68250,
    exitPrice: 69410,
    stopPrice: 67717,
    size: 0.75,
    pnl: 870,
  },
  cfd: {
    instrument: 'US500',
    entryPrice: 5480,
    exitPrice: 5512,
    stopPrice: 5464,
    size: 25,
    pnl: 800,
  },
};

const SAMPLE_RISK = 400;

function createSampleTrade(
  assetType: TradeTemplateAssetType
): PartialTradeFrontmatter {
  const sample = SAMPLE_INSTRUMENTS[assetType];
  const entryTime = new Date(2026, 2, 12, 9, 42);
  const exitTime = new Date(2026, 2, 12, 10, 18);
  return {
    instrument: sample.instrument,
    assetType,
    direction: 'long',
    entries: [{ time: entryTime, price: sample.entryPrice, size: sample.size }],
    exits: [
      {
        time: exitTime,
        price: sample.exitPrice,
        size: sample.size,
        hasExplicitPrice: true,
      },
    ],
    entryTime,
    exitTime,
    entryPrice: sample.entryPrice,
    exitPrice: sample.exitPrice,
    hasExplicitExitPrice: true,
    positionSize: sample.size,
    pnl: sample.pnl,
    currency: 'USD',
    stopLosses: [{ price: sample.stopPrice }],
    takeProfits: [
      { price: sample.exitPrice, closePercent: 50 },
      {
        price: sample.exitPrice + (sample.exitPrice - sample.entryPrice),
        closePercent: 50,
      },
    ],
    commission: 4.5,
    commissionType: 'fixed',
    fees: 1.2,
    account: ['Sample account'],
    images: createSampleTradeCharts({
      instrument: sample.instrument,
      entryPrice: sample.entryPrice,
      stopPrice: sample.stopPrice,
      exitPrice: sample.exitPrice,
    }),
    riskAmount: SAMPLE_RISK,
    rMultiple: sample.pnl / SAMPLE_RISK,
    setup: ['Opening range breakout'],
    mistake: ['Moved stop early'],
    tags: ['A+ setup', 'News day'],
    thesis:
      'Held above the opening range and reclaimed VWAP, so I took the breakout with a stop under the range low.',
    tradeRating: 4,
    reviewed: false,
  };
}

const PREVIEW_INTERACTIVE_SELECTOR =
  '.journalit-carousel-overlay-button, .journalit-carousel-thumbnail';

function blockOutsideCarousel(event: React.SyntheticEvent): void {
  const native = event.nativeEvent;
  if ('key' in native && native.key === 'Tab') return;
  const view = event.currentTarget.ownerDocument.defaultView;
  const target = event.target;
  if (
    view &&
    target instanceof view.Element &&
    target.closest(PREVIEW_INTERACTIVE_SELECTOR)
  )
    return;
  event.preventDefault();
  event.stopPropagation();
}

export const TradeLayoutPreview = memo<{
  template: TradeTemplate;
  assetType: TradeTemplateAssetType;
}>(({ template, assetType }) => {
  const data = useMemo(() => createSampleTrade(assetType), [assetType]);
  const deferredTemplate = useDeferredValue(template);
  const layout =
    deferredTemplate.id === template.id ? deferredTemplate : template;
  return (
    <DisplayPolicyProvider privacyModeOverride={false}>
      <div
        className="template-preview template-trade-layout-preview"
        onKeyDownCapture={blockOutsideCarousel}
        onClickCapture={blockOutsideCarousel}
        onBeforeInputCapture={blockOutsideCarousel}
        onPasteCapture={blockOutsideCarousel}
        onDropCapture={blockOutsideCarousel}
        onDragStartCapture={blockOutsideCarousel}
        onContextMenuCapture={blockOutsideCarousel}
      >
        <div className="journalit-trade-view">
          <div className="journalit-trade-note-wrapper">
            <TradeNote data={data} layout={layout} />
          </div>
        </div>
      </div>
    </DisplayPolicyProvider>
  );
});

TradeLayoutPreview.displayName = 'TradeLayoutPreview';
