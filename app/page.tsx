import { WordGenerator } from "@/components/WordGenerator";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 dark:bg-black p-4 md:p-8 font-sans">
      <main className="w-full max-w-3xl flex flex-col items-center justify-center gap-10 py-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            Word Generator
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto">
            Generate words of a specific length and get AI-powered definitions and usage examples.
          </p>
        </div>
        
        <WordGenerator />
      </main>
    </div>
  );
}
