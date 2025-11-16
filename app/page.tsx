"use client";

import { useState } from 'react';

type GeneratedVideo = {
  url: string;
  title: string;
  durationSec?: number;
};

export default function HomePage() {
  const [prompt, setPrompt] = useState('A cinematic aerial shot over neon-lit cyberpunk streets at night, rain reflections');
  const [isLoading, setIsLoading] = useState(false);
  const [videos, setVideos] = useState<GeneratedVideo[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      if (!res.ok) throw new Error('Failed to generate');
      const data = await res.json();
      setVideos(data.videos ?? []);
    } catch (e: any) {
      setError(e?.message ?? 'Unexpected error');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 p-6 md:p-10">
      {/* Hero */}
      <section className="mt-4 flex flex-col items-center gap-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Experimental UI
        </div>
        <h1 className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-4xl font-semibold tracking-tight text-transparent md:text-6xl">
          Veo 3
        </h1>
        <p className="max-w-2xl text-balance text-white/70">
          Explore prompt-to-video concepts with a sleek interface, featuring curated sample outputs.
          This demo does not call proprietary APIs.
        </p>
      </section>

      {/* Prompt form */}
      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <div className="flex-1">
            <label className="mb-2 block text-sm text-white/70">Prompt</label>
            <textarea
              className="min-h-[88px] w-full resize-y rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none ring-2 ring-transparent transition focus:border-white/20 focus:ring-brand-500/40"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the scene you want to see..."
            />
          </div>
          <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-brand-500 px-5 text-sm font-medium text-white shadow-sm transition enabled:hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? 'Generating?' : 'Generate'}
          </button>
        </div>
        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
      </section>

      {/* Results */}
      <section className="">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-medium text-white/90">Results</h2>
          {!!videos.length && (
            <span className="text-xs text-white/50">{videos.length} video{videos.length > 1 ? 's' : ''}</span>
          )}
        </div>
        {videos.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/10 p-10 text-center text-white/50">
            No results yet. Enter a prompt and click Generate.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {videos.map((v, i) => (
              <figure key={i} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
                <video
                  className="aspect-video w-full"
                  src={v.url}
                  poster="/poster.png"
                  controls
                  preload="metadata"
                />
                <figcaption className="flex items-center justify-between gap-2 p-3 text-sm text-white/70">
                  <span className="truncate">{v.title}</span>
                  {v.durationSec ? (
                    <span className="shrink-0 tabular-nums text-white/50">{v.durationSec}s</span>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="my-6 text-center text-xs text-white/40">
        Built for demo purposes. Not affiliated with proprietary models.
      </footer>
    </main>
  );
}
