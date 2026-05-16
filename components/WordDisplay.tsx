import type { WordData } from './WordGenerator';

export function WordDisplay({ data }: { data: WordData }) {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="pb-6 border-b border-zinc-200 dark:border-zinc-800">
        <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2 capitalize">
          {data.word}
        </h2>
        <div className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
          Length: {data.length} letters
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
            Definition
          </h3>
          <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed text-lg">
            {data.definition}
          </p>
        </div>
        
        {data.usage && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
              Example Usage
            </h3>
            <p className="italic text-zinc-700 dark:text-zinc-300 border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 py-2 bg-zinc-50 dark:bg-zinc-800/50 rounded-r-lg text-lg">
              "{data.usage}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
