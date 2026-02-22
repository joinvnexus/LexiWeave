export interface LexiWeaveSettings {
  isEnabled: boolean;
  targetLanguage: 'es' | 'fr';
  difficulty: number; // 0-100 percentage
}

export interface DictionaryEntry {
  [key: string]: {
    es: string;
    fr: string;
  };
}

export type Language = 'es' | 'fr';