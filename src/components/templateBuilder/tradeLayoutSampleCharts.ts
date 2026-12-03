import { t, type TranslationKey } from '../../lang/helpers';

export interface SampleChartLevels {
  instrument: string;
  entryPrice: number;
  stopPrice: number;
  exitPrice: number;
}

interface ChartView {
  timeframe: string;
  labelKey?: TranslationKey;
  seed: number;
  entryAt: number;
  exitAt?: number;
  overshoot: number;
  rangeDepth: number;
}

const VIEWS: ChartView[] = [
  {
    timeframe: '1m',
    labelKey: 'chart.legend.entry',
    seed: 11,
    entryAt: 38,
    overshoot: 0.15,
    rangeDepth: 0.9,
  },
  {
    timeframe: '15m',
    seed: 29,
    entryAt: 46,
    exitAt: 52,
    overshoot: 0.35,
    rangeDepth: 4,
  },
  {
    timeframe: '1m',
    labelKey: 'chart.legend.exit',
    seed: 47,
    entryAt: 12,
    exitAt: 44,
    overshoot: 0.05,
    rangeDepth: 0.6,
  },
];

const WIDTH = 1200;
const HEIGHT = 675;
const PLOT_LEFT = 24;
const PLOT_RIGHT = WIDTH - 130;
const PLOT_TOP = 70;
const PLOT_BOTTOM = HEIGHT - 40;
const CANDLES = 56;
const UP = '#26a69a';
const DOWN = '#ef5350';

function random(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatLevel(value: number): string {
  const decimals = Math.abs(value) >= 1000 ? 1 : Math.abs(value) >= 10 ? 2 : 4;
  return value.toFixed(decimals);
}

function buildCloses(view: ChartView, levels: SampleChartLevels): number[] {
  const next = random(view.seed);
  const risk = levels.entryPrice - levels.stopPrice;
  const reward = levels.exitPrice - levels.entryPrice;
  const exitAt = view.exitAt ?? CANDLES + 8;
  const rangeMid = levels.entryPrice - risk * view.rangeDepth * 0.5;
  const closes: number[] = [];
  for (let index = 0; index < CANDLES; index++) {
    const noise = (next() - 0.5) * risk * 0.45;
    let base: number;
    if (index < view.entryAt) {
      const wave = Math.sin(index / 3.2) * risk * view.rangeDepth * 0.35;
      base = rangeMid + wave;
    } else if (index <= exitAt) {
      const progress = (index - view.entryAt) / (exitAt - view.entryAt);
      base = levels.entryPrice + reward * progress;
    } else {
      const drift = (index - exitAt) / (CANDLES - exitAt);
      base = levels.exitPrice + reward * view.overshoot * drift;
    }
    closes.push(base + noise);
  }
  return closes;
}

function drawChart(view: ChartView, levels: SampleChartLevels): string {
  const next = random(view.seed * 7);
  const closes = buildCloses(view, levels);
  const risk = levels.entryPrice - levels.stopPrice;
  const candles = closes.map((close, index) => {
    const open = index === 0 ? close - risk * 0.1 : closes[index - 1];
    const wick = risk * (0.08 + next() * 0.25);
    return {
      open,
      close,
      high: Math.max(open, close) + wick * next(),
      low: Math.min(open, close) - wick * next(),
    };
  });
  const prices = candles
    .flatMap((candle) => [candle.high, candle.low])
    .concat(levels.stopPrice, levels.exitPrice);
  const pad = risk * 0.6;
  const max = Math.max(...prices) + pad;
  const min = Math.min(...prices) - pad;
  const y = (price: number): number =>
    PLOT_TOP + ((max - price) / (max - min)) * (PLOT_BOTTOM - PLOT_TOP);
  const step = (PLOT_RIGHT - PLOT_LEFT) / CANDLES;
  const x = (index: number): number => PLOT_LEFT + step * (index + 0.5);

  const parts: string[] = [
    `<rect width="${WIDTH}" height="${HEIGHT}" fill="#131722"/>`,
  ];
  for (let row = 1; row < 6; row++) {
    const lineY = PLOT_TOP + ((PLOT_BOTTOM - PLOT_TOP) / 6) * row;
    parts.push(
      `<line x1="0" x2="${WIDTH}" y1="${lineY}" y2="${lineY}" stroke="#1e2433"/>`
    );
  }
  for (let column = 1; column < 8; column++) {
    const lineX = PLOT_LEFT + ((PLOT_RIGHT - PLOT_LEFT) / 8) * column;
    parts.push(
      `<line x1="${lineX}" x2="${lineX}" y1="0" y2="${HEIGHT}" stroke="#1e2433"/>`
    );
  }
  candles.forEach((candle, index) => {
    const color = candle.close >= candle.open ? UP : DOWN;
    const top = y(Math.max(candle.open, candle.close));
    const body = Math.max(1.5, y(Math.min(candle.open, candle.close)) - top);
    parts.push(
      `<line x1="${x(index)}" x2="${x(index)}" y1="${y(candle.high)}" y2="${y(candle.low)}" stroke="${color}" stroke-width="1.5"/>`,
      `<rect x="${x(index) - step * 0.32}" y="${top}" width="${step * 0.64}" height="${body}" fill="${color}"/>`
    );
  });

  const level = (price: number, color: string, from: number): void => {
    const lineY = y(price);
    parts.push(
      `<line x1="${x(from)}" x2="${PLOT_RIGHT}" y1="${lineY}" y2="${lineY}" stroke="${color}" stroke-width="1.5" stroke-dasharray="6 4"/>`,
      `<rect x="${PLOT_RIGHT + 4}" y="${lineY - 15}" width="120" height="30" rx="4" fill="${color}"/>`,
      `<text x="${PLOT_RIGHT + 14}" y="${lineY + 7}" fill="#fff" font-size="19">${formatLevel(price)}</text>`
    );
  };
  level(levels.stopPrice, DOWN, view.entryAt);
  level(levels.entryPrice, '#2962ff', view.entryAt);
  level(levels.exitPrice, UP, view.entryAt);

  const entryY = y(candles[view.entryAt].low) + 14;
  parts.push(
    `<path d="M${x(view.entryAt)} ${entryY} l-8 14 h16 z" fill="#2962ff"/>`
  );
  if (view.exitAt !== undefined) {
    const exitY = y(candles[view.exitAt].high) - 14;
    parts.push(
      `<path d="M${x(view.exitAt)} ${exitY} l-8 -14 h16 z" fill="${DOWN}"/>`
    );
  }

  const label = view.labelKey
    ? `<tspan dx="16" fill="#787b86" font-size="26" font-weight="400">${escapeXml(t(view.labelKey))}</tspan>`
    : '';
  parts.push(
    `<text x="${PLOT_LEFT}" y="48" fill="#d1d4dc" font-size="34" font-weight="600">${levels.instrument} · ${view.timeframe}${label}</text>`
  );

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" font-family="sans-serif">${parts.join('')}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function createSampleTradeCharts(levels: SampleChartLevels): string[] {
  return VIEWS.map((view) => drawChart(view, levels));
}
