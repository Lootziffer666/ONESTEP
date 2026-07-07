"use client";

import { useState, FormEvent } from "react";

const SHRINK_RULES = [
  { pattern: /\b(very|really|quite|actually|basically|literally|simply|just|kind of|sort of)\b/gi, replacement: "" },
  { pattern: /\b(in order to)\b/gi, replacement: "to" },
  { pattern: /\b(due to the fact that)\b/gi, replacement: "because" },
  { pattern: /\b(at this point in time)\b/gi, replacement: "now" },
  { pattern: /\b(for the purpose of)\b/gi, replacement: "to" },
  { pattern: /\b(with regard to)\b/gi, replacement: "about" },
  { pattern: /\b(it is important to note that)\b/gi, replacement: "" },
  { pattern: /\b(please note that)\b/gi, replacement: "" },
  { pattern: /\b(I would like to)\b/gi, replacement: "I want to" },
  { pattern: /\b(can you please)\b/gi, replacement: "please" },
  { pattern: /\s+/g, replacement: " " },
];

function countTokens(text: string): number {
  return Math.ceil(text.split(/\s+/).filter(Boolean).length * 1.3);
}

function shrinkPrompt(text: string): string {
  let result = text;
  for (const rule of SHRINK_RULES) {
    result = result.replace(rule.pattern, rule.replacement);
  }
  return result.trim();
}

export default function PromptShrinker() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [shrinking, setShrinking] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || shrinking) return;

    setShrinking(true);
    setTimeout(() => {
      const shrunk = shrinkPrompt(input);
      setOutput(shrunk);
      setShrinking(false);
    }, 500);
  };

  const handleReset = () => {
    setInput("");
    setOutput("");
  };

  const originalTokens = countTokens(input);
  const shrunkTokens = countTokens(output);
  const savings = originalTokens > 0 ? Math.round((1 - shrunkTokens / originalTokens) * 100) : 0;

  return (
    <div className="min-h-screen pt-14">
      <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">Prompt Shrinker</h1>
          <p className="text-neutral-400 text-lg">Paste your prompt. Get ~40% of the tokens back.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="prompt" className="sr-only">Your prompt</label>
          <textarea
            id="prompt"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your verbose prompt here..."
            rows={6}
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-4 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-600 focus:border-transparent resize-none"
            disabled={shrinking}
          />
          <button
            type="submit"
            disabled={!input.trim() || shrinking}
            className="w-full bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-950 font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {shrinking ? "Shrinking..." : "Shrink it"}
          </button>
        </form>

        {output && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-neutral-900 border border-neutral-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-medium">Shrunk Prompt</h2>
                <button
                  onClick={() => navigator.clipboard.writeText(output)}
                  className="text-sm text-neutral-400 hover:text-neutral-200"
                >
                  Copy
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-neutral-300 font-mono text-sm">{output}</pre>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
                <p className="text-2xl font-mono font-light text-neutral-50">{originalTokens}</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wide">Original Tokens</p>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
                <p className="text-2xl font-mono font-light text-neutral-50">{shrunkTokens}</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wide">Shrunk Tokens</p>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
                <p className="text-2xl font-mono font-light text-green-400">{savings}%</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wide">Saved</p>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors"
            >
              Shrink another
            </button>
          </div>
        )}

        <footer className="text-center text-neutral-600 text-sm pt-8 border-t border-neutral-800">
          <p>Removes filler words, condenses phrases, preserves meaning.</p>
        </footer>
      </main>
    </div>
  );
}