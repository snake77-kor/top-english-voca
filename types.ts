export interface VocabularyItem {
  word: string;
  meaning: string;
}

export interface AnalysisState {
  status: 'idle' | 'loading' | 'success' | 'error';
  data: VocabularyItem[] | null;
  error: string | null;
}