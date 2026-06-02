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
        <label htmlFor="length-input" className="text-sm font-semibold text-text">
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
            className="flex-1 px-4 py-3 border border-line bg-canvas text-text focus:ring-2 focus:ring-accent focus:outline-none transition-shadow"
            placeholder="e.g. 5"
          />
          <button
            type="submit"
            disabled={loading || !length}
            className="px-6 py-3 bg-accent hover:bg-focus text-white font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px] flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="w-5 h-5 animate-[spin_2s_linear_infinite]" viewBox="0 0 24 24" fill="none">
                  {/* Outer orbit with dashed array */}
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 8" className="opacity-80" />
                  {/* Inner star/dot pulsing */}
                  <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" fill="currentColor" className="animate-pulse" />
                </svg>
                <div className="flex space-x-0.5">
                  <span className="animate-[bounce_1.4s_infinite_-0.32s]">.</span>
                  <span className="animate-[bounce_1.4s_infinite_-0.16s]">.</span>
                  <span className="animate-[bounce_1.4s_infinite]">.</span>
                </div>
              </>
            ) : (
              'Generate'
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
