"use client";

import { useState, FormEvent } from "react";

const TEMPLATES = {
  game: [
    "A {adj} {noun} where you {verb} {noun2} to {verb2} the {noun3}.",
    "Multiplayer {noun} about {verb}ing {noun2} with {adj} {noun3}.",
    "Roguelike {noun} where {noun2} {verb} and you must {verb2}.",
  ],
  story: [
    "In a {adj} world where {noun} {verb}, one {noun2} must {verb2} to {verb3}.",
    "{Noun} discovers {noun2} that {verb}s {adj}ly. Now they must {verb2}.",
    "When {noun} {verb}s, {noun2} {verb2}s the {adj} {noun3}.",
  ],
  app: [
    "An app that helps {noun} {verb} {noun2} by {verb}ing {adj} {noun3}.",
    "{Noun} for {noun2} who want to {verb} without {verb}ing {adj} {noun3}.",
    "Tool that {verb}s your {noun} into {adj} {noun2} automatically.",
  ],
  pitch: [
    "{Noun} is the {adj} way for {noun2} to {verb}. Unlike {noun3}, we {verb2}.",
    "We're building {noun} — {adj} {noun2} for {noun3}. {Verb}ing {noun4} since {year}.",
    "Stop {verb}ing {noun}. Start {verb}ing {adj} {noun2} with {Noun}.",
  ],
};

const WORD_BANKS = {
  adj: ["seamless", "radical", "quiet", "fierce", "gentle", "swift", "deep", "bright", "dark", "wild", "calm", "sharp", "soft", "bold", "keen"],
  noun: ["journey", "signal", "echo", "forge", "compass", "anchor", "spark", "bridge", "lens", "key", "path", "core", "pulse", "node", "flux"],
  noun2: ["developers", "creators", "teams", "users", "builders", "makers", "founders", "designers", "writers", "analysts"],
  noun3: ["chaos", "noise", "friction", "drudgery", "complexity", "guesswork", "waste", "delay", "confusion", "overhead"],
  noun4: ["workflows", "processes", "data", "insights", "decisions", "creations", "connections", "systems", "patterns"],
  verb: ["navigate", "transform", "unlock", "reveal", "craft", "forge", "bridge", "decode", "amplify", "distill", "align", "ignite"],
  verb2: ["simplify", "automate", "clarify", "accelerate", "empower", "liberate", "unite", "elevate", "refine", "master"],
  verb3: ["survive", "thrive", "escape", "discover", "create", "build", "find", "become", "transcend", "awaken"],
  year: ["2024", "2025", "2026"],
};

function fillTemplate(template: string, words: Record<string, string[]>): string {
  let result = template;
  for (const [key, bank] of Object.entries(words)) {
    const regex = new RegExp(`\\{${key}\\}`, "g");
    const capitalRegex = new RegExp(`\\{${key.toUpperCase()}\\}`, "g");
    result = result.replace(regex, () => bank[Math.floor(Math.random() * bank.length)]);
    result = result.replace(capitalRegex, () => {
      const w = bank[Math.floor(Math.random() * bank.length)];
      return w.charAt(0).toUpperCase() + w.slice(1);
    });
  }
  return result;
}

export default function CopywriterDice() {
  const [words, setWords] = useState("");
  const [result, setResult] = useState<Record<string, string> | null>(null);
  const [rolling, setRolling] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (rolling) return;

    const inputWords = words.split(/[\s, /[\s,]+/).filter(Boolean).slice(0, 3);
    const seedWords = inputWords.length > 0 ? inputWords : ["spark", "bridge", "forge"];
    
    setRolling(true);
    setTimeout(() => {
      const customBanks = { ...WORD_BANKS };
      seedWords.forEach((w, i) => {
        const keys = Object.keys(WORD_BANKS);
        customBanks[keys[i % keys.length]] = [w, ...WORD_BANKS[keys[i % keys.length]]];
      });

      const output: Record<string, string> = {};
      for (const [type, templates] of Object.entries(TEMPLATES)) {
        output[type] = fillTemplate(templates[Math.floor(Math.random() * templates.length)], customBanks);
      }
      setResult(output);
      setRolling(false);
    }, 500);
  };

  const handleReset = () => {
    setWords("");
    setResult(null);
  };

  return (
    <div className="min-h-screen pt-14">
      <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">Copywriter Dice</h1>
          <p className="text-neutral-400 text-lg">Enter 3 words. Get 4 ideas.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="words" className="sr-only">Three words</label>
          <input
            id="words"
            type="text"
            value={words}
            onChange={(e) => setWords(e.target.value)}
            placeholder="Three words (e.g. quiet, forge, signal)"
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-4 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-600 focus:border-transparent text-center text-lg letter-wide"
            maxLength={60}
            disabled={rolling}
          />
          <p className="text-center text-sm text-neutral-500">Optional — leave blank for randomness</p>
          <button
            type="submit"
            disabled={rolling}
            className="w-full bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-950 font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {rolling ? "Rolling..." : "Roll the Dice"}
          </button>
        </form>

        {result && (
          <div className="space-y-4 animate-fade-in">
            {[
              { key: "game", label: "🎮 Game Idea", emoji: "🎮" },
              { key: "story", label: "📖 Story", emoji: "📖" },
              { key: "app", label: "📱 App Idea", emoji: "📱" },
              { key: "pitch", label: "🎯 Pitch", emoji: "🎯" },
            ].map(({ key, label, emoji }, i) => (
              <div key={key} className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 animate-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{emoji}</span>
                  <h3 className="font-medium">{label}</h3>
                </div>
                <p className="text-neutral-300 text-lg leading-relaxed">{result[key]}</p>
                <button
                  onClick={() => navigator.clipboard.writeText(result[key])}
                  className="mt-3 text-sm text-neutral-400 hover:text-neutral-200 font-mono"
                >
                  Copy
                </button>
              </div>
            ))}
            
            <button onClick={handleReset} className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors">
              Roll again
            </button>
          </div>
        )}

        <footer className="text-center text-neutral-600 text-sm pt-8 border-t border-neutral-800">
          <p>Returns: Game idea • Story • App idea • Pitch. Your copywriter as a mini-version.</p>
        </footer>
      </main>
    </div>
  );
}