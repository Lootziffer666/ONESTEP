"use client";

import { useState, FormEvent } from "react";

const CUT_REASONS = [
  "No user asked for this",
  "Solves a problem that doesn't exist yet",
  "Nice-to-have, not must-have",
  "Can be a separate product later",
  "Requires scale you don't have",
  "Adds complexity without revenue",
  "Distracts from core value prop",
  "Someone else does this better",
  "Maintenance burden > value",
  "Pre-optimization",
  "Ego feature",
  "Investor asked, users didn't",
];

export default function FeatureFuneral() {
  const [features, setFeatures] = useState("");
  const [result, setResult] = useState<{ keep: string[]; cut: string[] } | null>(null);
  const [burying, setBurying] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!features.trim() || burying) return;

    setBurying(true);
    setTimeout(() => {
      const list = features.split(/\n|,/).map((f) => f.trim()).filter(Boolean);
      const keep = list.slice(0, Math.max(1, Math.ceil(list.length * 0.3)));
      const cut = list.slice(Math.max(1, Math.ceil(list.length * 0.3)));
      setResult({ keep, cut });
      setBurying(false);
    }, 600);
  };

  const handleReset = () => {
    setFeatures("");
    setResult(null);
  };

  return (
    <div className="min-h-screen pt-14">
      <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">Feature Funeral ⚰️</h1>
          <p className="text-neutral-400 text-lg">List your features. It tells you what to kill.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="features" className="sr-only">Features (one per line or comma-separated)</label>
          <textarea
            id="features"
            value={features}
            onChange={(e) => setFeatures(e.target.value)}
            placeholder="Feature 1\nFeature 2\nFeature 3\n..."
            rows={6}
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-4 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-600 focus:border-transparent resize-none"
            disabled={burying}
          />
          <button
            type="submit"
            disabled={!features.trim() || burying}
            className="w-full bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-950 font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {burying ? "Burying..." : "Hold the Funeral"}
          </button>
        </form>

        {result && (
          <div className="space-y-6 animate-fade-in">
            {result.cut.length > 0 && (
              <section>
                <h2 className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">⚰️</span>
                  <span className="font-medium text-red-300">Cut These ({result.cut.length})</span>
                </h2>
                <ul className="space-y-2">
                  {result.cut.map((feature, i) => (
                    <li key={i} className="bg-neutral-900 border border-red-900/30 rounded-lg p-3 animate-slide-up" style={{ animationDelay: `${i * 40}ms` }}>
                      <div className="flex items-start gap-3">
                        <span className="text-red-400 font-mono text-lg">✂️</span>
                        <div>
                          <p className="text-neutral-300">{feature}</p>
                          <p className="text-xs text-red-400/80 mt-0.5">
                            {CUT_REASONS[Math.floor(Math.random() * CUT_REASONS.length)]}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section>
              <h2 className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🌱</span>
                <span className="font-medium text-green-300">Keep for v0 ({result.keep.length})</span>
              </h2>
              <ul className="space-y-2">
                {result.keep.map((feature, i) => (
                  <li key={i} className="bg-neutral-900 border border-green-900/30 rounded-lg p-3 animate-slide-up" style={{ animationDelay: `${i * 40}ms` }}>
                    <div className="flex items-center gap-3">
                      <span className="text-green-400 font-mono text-lg">✓</span>
                      <p className="text-neutral-100">{feature}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <button onClick={handleReset} className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors">
              Another funeral
            </button>
          </div>
        )}

        <footer className="text-center text-neutral-600 text-sm pt-8 border-t border-neutral-800">
          <p>Says "Cut it" until only what belongs in v0 remains. Founders need exactly this.</p>
        </footer>
      </main>
    </div>
  );
}