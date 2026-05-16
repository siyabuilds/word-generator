import { useState } from 'react';

export function WordForm({ 
  onSubmit, 
  loading 
}: { 
  onSubmit: (length: number) => void;
  loading: boolean;
}) {
  const [length, setLength] = useState<number>(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (length > 0) {
      onSubmit(length);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
      <div className="flex flex-col gap-2">
        <label htmlFor="length-input" className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          Word Length
        </label>
        <div className="flex gap-3">
          <input
            id="length-input"
            type="number"
            min={1}
            max={50}
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value, 10))}
            disabled={loading}
            className="flex-1 px-4 py-3 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow"
            placeholder="e.g. 5"
          />
          <button
            type="submit"
            disabled={loading || !length}
            className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-900 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px]"
          >
            {loading ? 'Generating...' : 'Generate'}
          </button>
        </div>
      </div>
    </form>
  );
}
