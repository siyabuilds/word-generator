"use client";

import { WordDisplay } from './WordDisplay';
import { WordForm } from './WordForm';
import { useState } from 'react';

export interface WordData {
  word: string;
  definition: string;
  usage: string;
  length: number;
  source?: string;
}

export function WordGenerator() {
  const [data, setData] = useState<WordData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWord = async (length: number) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch(`/api/word-gen?length=${length}`);
      const json = await res.json();
      
      if (!res.ok) {
        throw new Error(json.error || 'Failed to generate word');
      }

      setData(json);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6 md:p-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm space-y-8">
      <WordForm onSubmit={fetchWord} loading={loading} />
      
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm font-medium rounded-lg border border-red-200 dark:border-red-900">
          {error}
        </div>
      )}
      
      {data && <WordDisplay data={data} />}
    </div>
  );
}
