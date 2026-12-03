import { extractBaseSymbol } from '../utils/symbolNormalizer';

export interface FuturesSpec {
  dollarPerPoint: number;
  tickSize: number;
  tickValue: number;
  name: string;
  exchange?: string;
}

export interface ForexSpec {
  lotSize: number;
  pipValue: number;
  pipSize: number;
  quoteCurrency?: string;
  name: string;
}

export const FUTURES_SPECS: Record<string, FuturesSpec> = {
  ES: {
    dollarPerPoint: 50,
    tickSize: 0.25,
    tickValue: 12.5,
    name: 'E-Mini S&P 500',
    exchange: 'CME',
  },
  MES: {
    dollarPerPoint: 5,
    tickSize: 0.25,
    tickValue: 1.25,
    name: 'Micro E-Mini S&P 500',
    exchange: 'CME',
  },
  NQ: {
    dollarPerPoint: 20,
    tickSize: 0.25,
    tickValue: 5.0,
    name: 'E-Mini NASDAQ-100',
    exchange: 'CME',
  },
  MNQ: {
    dollarPerPoint: 2,
    tickSize: 0.25,
    tickValue: 0.5,
    name: 'Micro E-Mini NASDAQ-100',
    exchange: 'CME',
  },
  YM: {
    dollarPerPoint: 5,
    tickSize: 1.0,
    tickValue: 5.0,
    name: 'E-Mini Dow',
    exchange: 'CBOT',
  },
  MYM: {
    dollarPerPoint: 0.5,
    tickSize: 1.0,
    tickValue: 0.5,
    name: 'Micro E-Mini Dow',
    exchange: 'CBOT',
  },
  RTY: {
    dollarPerPoint: 50,
    tickSize: 0.1,
    tickValue: 5.0,
    name: 'E-Mini Russell 2000',
    exchange: 'CME',
  },
  M2K: {
    dollarPerPoint: 5,
    tickSize: 0.1,
    tickValue: 0.5,
    name: 'Micro E-Mini Russell 2000',
    exchange: 'CME',
  },
  NKD: {
    dollarPerPoint: 5,
    tickSize: 5,
    tickValue: 25,
    name: 'Nikkei 225 (USD)',
    exchange: 'CME',
  },

  CL: {
    dollarPerPoint: 1000,
    tickSize: 0.01,
    tickValue: 10.0,
    name: 'Crude Oil',
    exchange: 'NYMEX',
  },
  MCL: {
    dollarPerPoint: 100,
    tickSize: 0.01,
    tickValue: 1.0,
    name: 'Micro Crude Oil',
    exchange: 'NYMEX',
  },
  QM: {
    dollarPerPoint: 500,
    tickSize: 0.025,
    tickValue: 12.5,
    name: 'E-mini Crude Oil',
    exchange: 'NYMEX',
  },
  NG: {
    dollarPerPoint: 10000,
    tickSize: 0.001,
    tickValue: 10.0,
    name: 'Natural Gas',
    exchange: 'NYMEX',
  },
  MNG: {
    dollarPerPoint: 1000,
    tickSize: 0.001,
    tickValue: 1,
    name: 'Micro Henry Hub Natural Gas',
    exchange: 'NYMEX',
  },
  QG: {
    dollarPerPoint: 2500,
    tickSize: 0.005,
    tickValue: 12.5,
    name: 'E-mini Natural Gas',
    exchange: 'NYMEX',
  },
  RB: {
    dollarPerPoint: 42000,
    tickSize: 0.0001,
    tickValue: 4.2,
    name: 'RBOB Gasoline',
    exchange: 'NYMEX',
  },
  HO: {
    dollarPerPoint: 42000,
    tickSize: 0.0001,
    tickValue: 4.2,
    name: 'Heating Oil',
    exchange: 'NYMEX',
  },

  GC: {
    dollarPerPoint: 100,
    tickSize: 0.1,
    tickValue: 10.0,
    name: 'Gold',
    exchange: 'COMEX',
  },
  MGC: {
    dollarPerPoint: 10,
    tickSize: 0.1,
    tickValue: 1.0,
    name: 'Micro Gold',
    exchange: 'COMEX',
  },
  SI: {
    dollarPerPoint: 5000,
    tickSize: 0.005,
    tickValue: 25.0,
    name: 'Silver',
    exchange: 'COMEX',
  },
  SIL: {
    dollarPerPoint: 1000,
    tickSize: 0.005,
    tickValue: 5,
    name: 'Micro Silver (1,000 oz)',
    exchange: 'COMEX',
  },
  HG: {
    dollarPerPoint: 25000,
    tickSize: 0.0005,
    tickValue: 12.5,
    name: 'Copper',
    exchange: 'COMEX',
  },
  MHG: {
    dollarPerPoint: 2500,
    tickSize: 0.0005,
    tickValue: 1.25,
    name: 'Micro Copper',
    exchange: 'COMEX',
  },
  PL: {
    dollarPerPoint: 50,
    tickSize: 0.1,
    tickValue: 5.0,
    name: 'Platinum',
    exchange: 'NYMEX',
  },

  ZC: {
    dollarPerPoint: 50,
    tickSize: 0.25,
    tickValue: 12.5,
    name: 'Corn',
    exchange: 'CBOT',
  },
  ZS: {
    dollarPerPoint: 50,
    tickSize: 0.25,
    tickValue: 12.5,
    name: 'Soybeans',
    exchange: 'CBOT',
  },
  ZW: {
    dollarPerPoint: 50,
    tickSize: 0.25,
    tickValue: 12.5,
    name: 'Wheat',
    exchange: 'CBOT',
  },

  '6E': {
    dollarPerPoint: 125000,
    tickSize: 0.00005,
    tickValue: 6.25,
    name: 'Euro FX',
    exchange: 'CME',
  },
  M6E: {
    dollarPerPoint: 12500,
    tickSize: 0.0001,
    tickValue: 1.25,
    name: 'Micro Euro FX',
    exchange: 'CME',
  },
  '6B': {
    dollarPerPoint: 62500,
    tickSize: 0.0001,
    tickValue: 6.25,
    name: 'British Pound',
    exchange: 'CME',
  },
  M6B: {
    dollarPerPoint: 6250,
    tickSize: 0.0001,
    tickValue: 0.625,
    name: 'Micro British Pound',
    exchange: 'CME',
  },
  '6J': {
    dollarPerPoint: 12500000,
    tickSize: 0.0000005,
    tickValue: 6.25,
    name: 'Japanese Yen',
    exchange: 'CME',
  },
  MJY: {
    dollarPerPoint: 1250000,
    tickSize: 0.000001,
    tickValue: 1.25,
    name: 'Micro Japanese Yen',
    exchange: 'CME',
  },
  '6A': {
    dollarPerPoint: 100000,
    tickSize: 0.00005,
    tickValue: 5,
    name: 'Australian Dollar',
    exchange: 'CME',
  },
  M6A: {
    dollarPerPoint: 10000,
    tickSize: 0.0001,
    tickValue: 1,
    name: 'Micro Australian Dollar',
    exchange: 'CME',
  },
  '6C': {
    dollarPerPoint: 100000,
    tickSize: 0.00005,
    tickValue: 5,
    name: 'Canadian Dollar',
    exchange: 'CME',
  },
  MCD: {
    dollarPerPoint: 10000,
    tickSize: 0.0001,
    tickValue: 1,
    name: 'Micro Canadian Dollar',
    exchange: 'CME',
  },
  '6S': {
    dollarPerPoint: 125000,
    tickSize: 0.00005,
    tickValue: 6.25,
    name: 'Swiss Franc',
    exchange: 'CME',
  },
  MSF: {
    dollarPerPoint: 12500,
    tickSize: 0.0001,
    tickValue: 1.25,
    name: 'Micro Swiss Franc',
    exchange: 'CME',
  },

  ZT: {
    dollarPerPoint: 2000,
    tickSize: 0.00390625,
    tickValue: 7.8125,
    name: '2-Year T-Note',
    exchange: 'CBOT',
  },
  ZN: {
    dollarPerPoint: 1000,
    tickSize: 0.015625,
    tickValue: 15.625,
    name: '10-Year T-Note',
    exchange: 'CBOT',
  },
  ZB: {
    dollarPerPoint: 1000,
    tickSize: 0.03125,
    tickValue: 31.25,
    name: '30-Year T-Bond',
    exchange: 'CBOT',
  },
  ZF: {
    dollarPerPoint: 1000,
    tickSize: 0.0078125,
    tickValue: 7.8125,
    name: '5-Year T-Note',
    exchange: 'CBOT',
  },
  TN: {
    dollarPerPoint: 1000,
    tickSize: 0.015625,
    tickValue: 15.625,
    name: 'Ultra 10-Year T-Note',
    exchange: 'CBOT',
  },
  UB: {
    dollarPerPoint: 1000,
    tickSize: 0.03125,
    tickValue: 31.25,
    name: 'Ultra T-Bond',
    exchange: 'CBOT',
  },

  BTC: {
    dollarPerPoint: 5,
    tickSize: 5,
    tickValue: 25,
    name: 'Bitcoin',
    exchange: 'CME',
  },
  MBT: {
    dollarPerPoint: 0.1,
    tickSize: 5,
    tickValue: 0.5,
    name: 'Micro Bitcoin',
    exchange: 'CME',
  },
  ETH: {
    dollarPerPoint: 50,
    tickSize: 0.5,
    tickValue: 25,
    name: 'Ether',
    exchange: 'CME',
  },
  MET: {
    dollarPerPoint: 0.1,
    tickSize: 0.5,
    tickValue: 0.05,
    name: 'Micro Ether',
    exchange: 'CME',
  },
};

export const FOREX_SPECS: Record<string, ForexSpec> = {
  EURUSD: {
    lotSize: 100000,
    pipValue: 10.0,
    pipSize: 0.0001,
    quoteCurrency: 'USD',
    name: 'Euro / US Dollar',
  },
  GBPUSD: {
    lotSize: 100000,
    pipValue: 10.0,
    pipSize: 0.0001,
    quoteCurrency: 'USD',
    name: 'British Pound / US Dollar',
  },
  USDJPY: {
    lotSize: 100000,
    pipValue: 9.09,
    pipSize: 0.01,
    quoteCurrency: 'JPY',
    name: 'US Dollar / Japanese Yen',
  },
  USDCHF: {
    lotSize: 100000,
    pipValue: 11.0,
    pipSize: 0.0001,
    quoteCurrency: 'CHF',
    name: 'US Dollar / Swiss Franc',
  },
  AUDUSD: {
    lotSize: 100000,
    pipValue: 10.0,
    pipSize: 0.0001,
    quoteCurrency: 'USD',
    name: 'Australian Dollar / US Dollar',
  },
  USDCAD: {
    lotSize: 100000,
    pipValue: 7.5,
    pipSize: 0.0001,
    quoteCurrency: 'CAD',
    name: 'US Dollar / Canadian Dollar',
  },
  NZDUSD: {
    lotSize: 100000,
    pipValue: 10.0,
    pipSize: 0.0001,
    quoteCurrency: 'USD',
    name: 'New Zealand Dollar / US Dollar',
  },
  EURGBP: {
    lotSize: 100000,
    pipValue: 13.0,
    pipSize: 0.0001,
    quoteCurrency: 'GBP',
    name: 'Euro / British Pound',
  },
  EURJPY: {
    lotSize: 100000,
    pipValue: 9.09,
    pipSize: 0.01,
    quoteCurrency: 'JPY',
    name: 'Euro / Japanese Yen',
  },
  GBPJPY: {
    lotSize: 100000,
    pipValue: 9.09,
    pipSize: 0.01,
    quoteCurrency: 'JPY',
    name: 'British Pound / Japanese Yen',
  },
  XAUUSD: {
    lotSize: 100,
    pipValue: 1.0,
    pipSize: 0.01,
    quoteCurrency: 'USD',
    name: 'Gold / US Dollar',
  },
};

export type LibraryAssetType = 'stock' | 'futures' | 'forex' | 'cfd' | 'crypto';

interface LibraryInstrument {
  symbol: string;
  name: string;
}

export interface InstrumentLibraryMatch {
  symbol: string;
  name: string;
  futures?: FuturesSpec;
  forex?: ForexSpec;
}

const STOCK_LIBRARY: readonly LibraryInstrument[] = [
  { symbol: 'AAPL', name: 'Apple' },
  { symbol: 'MSFT', name: 'Microsoft' },
  { symbol: 'NVDA', name: 'NVIDIA' },
  { symbol: 'AMZN', name: 'Amazon' },
  { symbol: 'META', name: 'Meta Platforms' },
  { symbol: 'GOOGL', name: 'Alphabet Class A' },
  { symbol: 'GOOG', name: 'Alphabet Class C' },
  { symbol: 'TSLA', name: 'Tesla' },
  { symbol: 'AVGO', name: 'Broadcom' },
  { symbol: 'AMD', name: 'Advanced Micro Devices' },
  { symbol: 'NFLX', name: 'Netflix' },
  { symbol: 'INTC', name: 'Intel' },
  { symbol: 'PLTR', name: 'Palantir Technologies' },
  { symbol: 'COIN', name: 'Coinbase Global' },
  { symbol: 'MSTR', name: 'Strategy (MicroStrategy)' },
  { symbol: 'HOOD', name: 'Robinhood Markets' },
  { symbol: 'SMCI', name: 'Super Micro Computer' },
  { symbol: 'ORCL', name: 'Oracle' },
  { symbol: 'CRM', name: 'Salesforce' },
  { symbol: 'ADBE', name: 'Adobe' },
  { symbol: 'UBER', name: 'Uber Technologies' },
  { symbol: 'SHOP', name: 'Shopify' },
  { symbol: 'PYPL', name: 'PayPal' },
  { symbol: 'SOFI', name: 'SoFi Technologies' },
  { symbol: 'BABA', name: 'Alibaba Group' },
  { symbol: 'JPM', name: 'JPMorgan Chase' },
  { symbol: 'BAC', name: 'Bank of America' },
  { symbol: 'V', name: 'Visa' },
  { symbol: 'MA', name: 'Mastercard' },
  { symbol: 'WMT', name: 'Walmart' },
  { symbol: 'COST', name: 'Costco Wholesale' },
  { symbol: 'DIS', name: 'Walt Disney' },
  { symbol: 'BA', name: 'Boeing' },
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF' },
  { symbol: 'QQQ', name: 'Invesco QQQ (Nasdaq-100) ETF' },
  { symbol: 'IWM', name: 'iShares Russell 2000 ETF' },
  { symbol: 'DIA', name: 'SPDR Dow Jones Industrial Average ETF' },
  { symbol: 'VOO', name: 'Vanguard S&P 500 ETF' },
  { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF' },
  { symbol: 'TQQQ', name: 'ProShares UltraPro QQQ' },
  { symbol: 'SQQQ', name: 'ProShares UltraPro Short QQQ' },
  { symbol: 'SOXL', name: 'Direxion Daily Semiconductor Bull 3X' },
  { symbol: 'SMH', name: 'VanEck Semiconductor ETF' },
  { symbol: 'GLD', name: 'SPDR Gold Shares' },
  { symbol: 'SLV', name: 'iShares Silver Trust' },
  { symbol: 'TLT', name: 'iShares 20+ Year Treasury Bond ETF' },
  { symbol: 'XLF', name: 'Financial Select Sector SPDR' },
  { symbol: 'XLE', name: 'Energy Select Sector SPDR' },
  { symbol: 'ARKK', name: 'ARK Innovation ETF' },
];

const CFD_LIBRARY: readonly LibraryInstrument[] = [
  { symbol: 'US30', name: 'Dow Jones 30 index' },
  { symbol: 'NAS100', name: 'Nasdaq 100 index' },
  { symbol: 'SPX500', name: 'S&P 500 index' },
  { symbol: 'GER40', name: 'DAX 40 index' },
  { symbol: 'UK100', name: 'FTSE 100 index' },
  { symbol: 'JPN225', name: 'Nikkei 225 index' },
  { symbol: 'FRA40', name: 'CAC 40 index' },
  { symbol: 'EU50', name: 'Euro Stoxx 50 index' },
  { symbol: 'AUS200', name: 'S&P/ASX 200 index' },
  { symbol: 'HK50', name: 'Hang Seng index' },
  { symbol: 'XAUUSD', name: 'Gold' },
  { symbol: 'XAGUSD', name: 'Silver' },
  { symbol: 'USOIL', name: 'WTI crude oil' },
  { symbol: 'UKOIL', name: 'Brent crude oil' },
  { symbol: 'NATGAS', name: 'Natural gas' },
  { symbol: 'EURUSD', name: 'Euro / US Dollar' },
  { symbol: 'GBPUSD', name: 'British Pound / US Dollar' },
  { symbol: 'USDJPY', name: 'US Dollar / Japanese Yen' },
  { symbol: 'AUDUSD', name: 'Australian Dollar / US Dollar' },
  { symbol: 'USDCAD', name: 'US Dollar / Canadian Dollar' },
  { symbol: 'USDCHF', name: 'US Dollar / Swiss Franc' },
];

const CRYPTO_LIBRARY: readonly LibraryInstrument[] = [
  { symbol: 'BTCUSD', name: 'Bitcoin / US Dollar' },
  { symbol: 'ETHUSD', name: 'Ether / US Dollar' },
  { symbol: 'SOLUSD', name: 'Solana / US Dollar' },
  { symbol: 'XRPUSD', name: 'XRP / US Dollar' },
  { symbol: 'BNBUSD', name: 'BNB / US Dollar' },
  { symbol: 'DOGEUSD', name: 'Dogecoin / US Dollar' },
  { symbol: 'ADAUSD', name: 'Cardano / US Dollar' },
  { symbol: 'AVAXUSD', name: 'Avalanche / US Dollar' },
  { symbol: 'LINKUSD', name: 'Chainlink / US Dollar' },
  { symbol: 'LTCUSD', name: 'Litecoin / US Dollar' },
  { symbol: 'DOTUSD', name: 'Polkadot / US Dollar' },
  { symbol: 'BCHUSD', name: 'Bitcoin Cash / US Dollar' },
  { symbol: 'BTCUSDT', name: 'Bitcoin / Tether' },
  { symbol: 'ETHUSDT', name: 'Ether / Tether' },
  { symbol: 'SOLUSDT', name: 'Solana / Tether' },
];

interface LibraryEntry extends InstrumentLibraryMatch {
  searchName: string;
}

function libraryEntries(
  instruments: readonly InstrumentLibraryMatch[]
): LibraryEntry[] {
  return instruments.map((instrument) => ({
    ...instrument,
    searchName: instrument.name.toLowerCase(),
  }));
}

const LIBRARIES: Record<LibraryAssetType, LibraryEntry[]> = {
  stock: libraryEntries(STOCK_LIBRARY),
  futures: libraryEntries(
    Object.entries(FUTURES_SPECS).map(([symbol, spec]) => ({
      symbol,
      name: spec.name,
      futures: spec,
    }))
  ),
  forex: libraryEntries(
    Object.entries(FOREX_SPECS).map(([symbol, spec]) => ({
      symbol,
      name: spec.name,
      forex: spec,
    }))
  ),
  cfd: libraryEntries(CFD_LIBRARY),
  crypto: libraryEntries(CRYPTO_LIBRARY),
};

const LIBRARY_ASSET_TYPES: ReadonlySet<string> = new Set(
  Object.keys(LIBRARIES)
);

export function isLibraryAssetType(
  assetType: string | undefined
): assetType is LibraryAssetType {
  return assetType !== undefined && LIBRARY_ASSET_TYPES.has(assetType);
}

export function searchInstrumentLibrary(
  assetType: LibraryAssetType,
  query: string,
  limit = 6
): InstrumentLibraryMatch[] {
  const symbolQuery = query.trim().toUpperCase();
  if (!symbolQuery) return [];
  const root =
    assetType === 'futures' ? extractBaseSymbol(symbolQuery) : undefined;
  const longQuery = symbolQuery.length >= 3;
  const nameQuery = symbolQuery.toLowerCase();
  const rank = (entry: LibraryEntry): number => {
    if (entry.symbol === symbolQuery || entry.symbol === root) return 0;
    if (entry.symbol.startsWith(symbolQuery)) return 1;
    if (!longQuery) return -1;
    if (entry.symbol.includes(symbolQuery)) return 2;
    if (entry.searchName.includes(nameQuery)) return 3;
    return -1;
  };
  return LIBRARIES[assetType]
    .flatMap((entry) => {
      const score = rank(entry);
      return score < 0 ? [] : [{ score, entry }];
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map(({ entry: { searchName: _searchName, ...match } }) => match);
}

function getLibraryFuturesSpec(symbol: string): FuturesSpec | undefined {
  const upper = symbol.trim().toUpperCase();
  return FUTURES_SPECS[upper] ?? FUTURES_SPECS[extractBaseSymbol(upper)];
}

export function matchesLibraryFuturesSpec(
  symbol: string,
  values: { dollarPerPoint?: number; tickSize?: number; tickValue?: number }
): boolean {
  const spec = getLibraryFuturesSpec(symbol);
  return (
    spec !== undefined &&
    spec.dollarPerPoint === values.dollarPerPoint &&
    spec.tickSize === values.tickSize &&
    spec.tickValue === values.tickValue
  );
}

export function matchesLibraryForexSpec(
  symbol: string,
  values: { lotSize?: number; pipValue?: number }
): boolean {
  const spec = FOREX_SPECS[symbol.trim().toUpperCase()];
  return (
    spec !== undefined &&
    spec.lotSize === values.lotSize &&
    spec.pipValue === values.pipValue
  );
}
