import type { Mistake } from '../../services/mistake/types';
import type { MistakeAnalytics } from '../../services/mistake/MistakeService';

export type MistakesViewPage = 'overview' | 'detail';

export interface MistakesViewState {
  page: MistakesViewPage;
  mistakeId?: string;
  mistakePath?: string;
  mistakeName?: string;
}

export interface MistakeViewModel {
  mistake: Mistake;
}

export interface MistakesDataState {
  viewModels: MistakeViewModel[];
  analytics: MistakeAnalytics | null;
  loadError: string | null;
  hasLoadedData: boolean;
}
