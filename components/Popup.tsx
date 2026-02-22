import React, { useState, useEffect } from 'react';
import { StorageManager } from '../utils/storage';
import type { Language } from '../types';

export default function Popup() {
  const [isEnabled, setIsEnabled] = useState(true);
  const [targetLanguage, setTargetLanguage] = useState<Language>('es');
  const [difficulty, setDifficulty] = useState(13);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const [enabled, language, diff] = await Promise.all([
        StorageManager.getIsEnabled(),
        StorageManager.getTargetLanguage(),
        StorageManager.getDifficulty(),
      ]);
      
      setIsEnabled(enabled);
      setTargetLanguage(language);
      setDifficulty(diff);
    } catch (error) {
      console.error('Failed to load settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggle = async () => {
    const newValue = !isEnabled;
    setIsEnabled(newValue);
    await StorageManager.setIsEnabled(newValue);
  };

  const handleLanguageChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const language = e.target.value as Language;
    setTargetLanguage(language);
    await StorageManager.setTargetLanguage(language);
  };

  const handleDifficultyChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    setDifficulty(value);
    await StorageManager.setDifficulty(value);
  };

  if (isLoading) {
    return (
      <div className="w-80 p-6 bg-white">
        <div className="flex justify-center items-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 p-6 bg-white font-sans">
      {/* Header with spider web icon */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="text-blue-600">🕸️</span>
        LexiWeave
      </h1>

      <div className="space-y-5">
        {/* Enable Extension Toggle */}
        <div className="flex items-center justify-between">
          <span className="text-base text-gray-800">Enable Extension</span>
          <button
            onClick={handleToggle}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full
              transition-colors focus:outline-none
              ${isEnabled ? 'bg-blue-600' : 'bg-gray-300'}
            `}
          >
            <span
              className={`
                inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform
                ${isEnabled ? 'translate-x-5' : 'translate-x-0.5'}
              `}
            />
          </button>
        </div>

        {/* Target Language Label */}
        <div className="text-base text-gray-800">Target Language</div>

        {/* Language Selector - French selected by default */}
        <select
          value={targetLanguage}
          onChange={handleLanguageChange}
          className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
            backgroundPosition: 'right 0.75rem center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '1.25rem',
          }}
        >
          <option value="es">Spanish</option>
          <option value="fr">French</option>
        </select>

        {/* Replacement Frequency Label */}
        <div className="text-base text-gray-800">Replacement Frequency</div>

        {/* Percentage Display */}
        <div className="text-2xl font-medium text-gray-800">
          {difficulty}%
        </div>

        {/* Slider */}
        <input
          type="range"
          min="1"
          max="30"
          value={difficulty}
          onChange={handleDifficultyChange}
          className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #2563eb 0%, #2563eb ${difficulty}%, #e5e7eb ${difficulty}%, #e5e7eb 100%)`
          }}
        />

        {/* Helper Text */}
        <div className="text-sm text-gray-500">
          Percentage of words to replace
        </div>

        {/* Active Status - Only shown when enabled */}
        {isEnabled && (
          <div className="mt-4 py-2 text-blue-600 text-sm">
            Active on this page
          </div>
        )}

        {/* Footer Note */}
        <div className="text-xs text-gray-400 text-center pt-2 border-t border-gray-100">
          Hover over translated words to see original
        </div>
      </div>
    </div>
  );
}