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
    <div className="w-full max-w-lg mx-auto p-6 md:p-8 glass-panel space-y-8">
      <WordForm onSubmit={fetchWord} loading={loading} />
      
      {error && (
        <div className="p-4 bg-red-950/30 text-red-400 text-sm font-medium border border-line">
          {error}
        </div>
      )}
      
      {data && <WordDisplay data={data} />}
    </div>
  );
}
