import type { Language, LexiWeaveSettings } from '../types';

const DEFAULT_SETTINGS: LexiWeaveSettings = {
  isEnabled: true,
  targetLanguage: 'es',
  difficulty: 10,
};

const STORAGE_KEYS = {
  isEnabled: 'lexiweave_enabled',
  targetLanguage: 'lexiweave_language',
  difficulty: 'lexiweave_difficulty',
} as const;

class StorageManagerClass {
  // Getters
  async getIsEnabled(): Promise<boolean> {
    const result = await chrome.storage.local.get(STORAGE_KEYS.isEnabled);
    return result[STORAGE_KEYS.isEnabled] ?? DEFAULT_SETTINGS.isEnabled;
  }

  async getTargetLanguage(): Promise<Language> {
    const result = await chrome.storage.local.get(STORAGE_KEYS.targetLanguage);
    return (result[STORAGE_KEYS.targetLanguage] as Language) ?? DEFAULT_SETTINGS.targetLanguage;
  }

  async getDifficulty(): Promise<number> {
    const result = await chrome.storage.local.get(STORAGE_KEYS.difficulty);
    return result[STORAGE_KEYS.difficulty] ?? DEFAULT_SETTINGS.difficulty;
  }

  async getAllSettings(): Promise<LexiWeaveSettings> {
    const [isEnabled, targetLanguage, difficulty] = await Promise.all([
      this.getIsEnabled(),
      this.getTargetLanguage(),
      this.getDifficulty(),
    ]);
    return { isEnabled, targetLanguage, difficulty };
  }

  // Setters
  async setIsEnabled(value: boolean): Promise<void> {
    await chrome.storage.local.set({ [STORAGE_KEYS.isEnabled]: value });
  }

  async setTargetLanguage(language: Language): Promise<void> {
    await chrome.storage.local.set({ [STORAGE_KEYS.targetLanguage]: language });
  }

  async setDifficulty(value: number): Promise<void> {
    await chrome.storage.local.set({ [STORAGE_KEYS.difficulty]: value });
  }

  // Watchers for changes
  watchEnabled(callback: (enabled: boolean) => void): void {
    chrome.storage.onChanged.addListener((changes) => {
      if (STORAGE_KEYS.isEnabled in changes) {
        callback(changes[STORAGE_KEYS.isEnabled].newValue);
      }
    });
  }

  watchLanguage(callback: (language: Language) => void): void {
    chrome.storage.onChanged.addListener((changes) => {
      if (STORAGE_KEYS.targetLanguage in changes) {
        callback(changes[STORAGE_KEYS.targetLanguage].newValue);
      }
    });
  }

  watchDifficulty(callback: (difficulty: number) => void): void {
    chrome.storage.onChanged.addListener((changes) => {
      if (STORAGE_KEYS.difficulty in changes) {
        callback(changes[STORAGE_KEYS.difficulty].newValue);
      }
    });
  }
}

export const StorageManager = new StorageManagerClass();
