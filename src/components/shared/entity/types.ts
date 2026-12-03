import type { ObsidianIconComponent } from '../icons/ObsidianIcon';

export type EntityBadgeTone =
  | 'neutral'
  | 'positive'
  | 'accent'
  | 'warning'
  | 'negative';

type EntityAttentionSeverity = 'info' | 'warning' | 'critical' | 'success';

export interface EntityAttentionItem {
  key: string;
  severity: EntityAttentionSeverity;
  icon: ObsidianIconComponent;
  title: string;
  detail: string;
  onSelect?: () => void;
}

export interface EntityHealthSegment {
  key: string;
  complete: boolean;
}

export interface EntityCountItem {
  value: string;
  label: string;
}
