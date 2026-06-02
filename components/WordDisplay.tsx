import type { WordData } from './WordGenerator';

export function WordDisplay({ data }: { data: WordData }) {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="pb-6 border-b border-line">
        <h2 className="text-4xl font-extrabold tracking-tight text-primary mb-2 capitalize display-font">
          {data.word}
        </h2>
        <div className="text-sm text-muted font-medium mono">
          Length: {data.length} letters
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <h3 className="eyebrow mb-2">
            Definition
          </h3>
          <p className="text-text leading-relaxed text-lg">
            {data.definition}
          </p>
        </div>
        
        {data.usage && (
          <div>
            <h3 className="eyebrow mb-2">
              Example Usage
            </h3>
            <p className="italic text-text border-l-4 border-line pl-4 py-2 bg-surface text-lg">
              "{data.usage}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
