import type { LabelColor } from '../../types/labelColor';

export type MistakeStatus = 'active' | 'archived';

export interface MistakePlanItem {
  id: string;
  label: string;
  done: boolean;
  order: number;
}

export interface Mistake {
  id: string;
  name: string;
  filePath: string;
  status: MistakeStatus;
  color?: LabelColor;
  tags: string[];
  planItems: MistakePlanItem[];
  notesMarkdown: string;
  linkedNotes: string[];
  createdAt: string;
  updatedAt: string;
}

export interface MistakeData {
  name: string;
  status?: MistakeStatus;
  color?: LabelColor | null;
  tags?: string[];
  planItems?: MistakePlanItem[];
  notesMarkdown?: string;
  linkedNotes?: string[];
}

export interface MistakeFilter {
  status?: MistakeStatus;
  search?: string;
}

export interface MistakeRefResolution {
  kind: 'resolved' | 'unmanaged' | 'ambiguous';
  raw: string;
  mistake?: Mistake;
  mistakes?: Mistake[];
}

export interface MistakeTradeRecord {
  path?: string;
  entryTime: string;
  tradingDay: string;
  mistakes: string[];
  instrument: string | null;
  side: 'long' | 'short' | null;
  setups: string[];
  pnl: number | null;
}

export interface MistakeSessionRecord {
  source: 'review' | 'missed';
  tradingDay: string;
  mistakes: string[];
}
