import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/schema';
import { analyzeReceipt } from '../lib/gemini';
import { compressImage } from '../lib/image';

export function useGemini() {
  const settings = useLiveQuery(() => db.settings.get('singleton'));
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiKey = settings?.geminiApiKey;
  const hasApiKey = !!apiKey;

  async function setApiKey(key: string) {
    await db.settings.update('singleton', { geminiApiKey: key || undefined });
  }

  async function analyze(file: File) {
    if (!apiKey) {
      setError('Brak klucza API. Dodaj klucz w ustawieniach.');
      return null;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const base64 = await compressImage(file);
      const result = await analyzeReceipt(base64, apiKey);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Nieznany błąd';
      setError(message);
      return null;
    } finally {
      setIsAnalyzing(false);
    }
  }

  return {
    hasApiKey,
    isAnalyzing,
    error,
    setApiKey,
    analyze,
    clearError: () => setError(null),
  };
}
