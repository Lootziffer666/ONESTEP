"use client";

import { useState, FormEvent } from "react";

const STRESS_TESTS = [
  { key: "competition", label: "Competition", emoji: "🥊", desc: "How crowded is the market?" },
  { key: "feasibility", label: "Feasibility", emoji: "⚙️", desc: "Can you actually build this?" },
  { key: "mvpSize", label: "MVP Size", emoji: "📦", desc: "How much to build before launch?" },
  { key: "marketability", label: "Marketability", emoji: "📢", desc: "How easy to reach customers?" },
  { key: "risk", label: "Risk", emoji: "⚠️", desc: "Technical, market, execution risk" },
];

const LIGHTS = [
  { level: "green", label: "Green", desc: "Favorable" },
  { level: "yellow", label: "Yellow", desc: "Caution" },
  { level: "red", label: "Red", desc: "Concerning" },
];

function assessIdea(text: string) {
  const lower = text.toLowerCase();
  const results: Record<string, "green" | "yellow" | "red"> = {};
  
  // Competition signals
  const compSignals = { 
    green: ["niche", "unique", "first", "underserved", "blue ocean"],
    yellow: ["some competitors", "differentiated", "better UX", "specific vertical"],
    red: ["saturated", "crowded", "big players", "established market", "red ocean"],
  };
  
  // Feasibility signals
  const feasSignals = {
    green: ["simple", "straightforward", "known tech", "proven", "MVP in weeks"],
    yellow: ["moderate", "some complexity", "new library", "few unknowns"],
    red: ["complex", "R&D needed", "unproven", "hard tech", "months to prototype"],
  };
  
  // MVP size signals
  const mvpSignals = {
    green: ["small", "days", "weeks", "single feature", "micro", "tiny"],
    yellow: ["medium", "month", "few features", "core only"],
    red: ["large", "months", "platform", "many features", "full product"],
  };
  
  // Marketability signals
  const marketSignals = {
    green: ["clear audience", "easy to reach", "viral potential", "strong pain", "willing to pay"],
    yellow: ["findable", "some channels", "moderate pain", "need education"],
    red: ["hard to reach", "no budget", "latent need", "long sales cycle", "enterprise only"],
  };
  
  // Risk signals
  const riskSignals = {
    green: ["low risk", "proven model", "revenue clear", "technical debt low"],
    yellow: ["moderate risk", "some unknowns", "pivot possible"],
    red: ["high risk", "unproven", "regulatory", "platform dependent", "single point of failure"],
  };
  
  const allSignals = {
    competition: compSignals,
    feasibility: feasSignals,
    mvpSize: mvpSignals,
    marketability: marketSignals,
    risk: riskSignals,
  };
  
  for (const [key, signals] of Object.entries(allSignals)) {
    let score = 0;
    for (const [level, keywords] of Object.entries(signals)) {
      for (const kw of keywords) {
        if (lower.includes(kw)) {
          score += level === "green" ? 2 : level === "yellow" ? 1 : -2;
        }
      }
    }
    results[key] = score >= 2 ? "green" : score <= -1 ? "red" : "yellow";
  }
  
  return results;
}

export default function AppStressTest() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState<Record<string, "green" | "yellow" | "red"> | null>(null);
  const [testing, setTesting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!idea.trim() || testing) return;

    setTesting(true);
    setTimeout(() => {
      setResult(assessIdea(idea));
      setTesting(false);
    }, 800);
  };

  const handleReset = () => {
    setIdea("");
    setResult(null);
  };

  return (
    <div className="min-h-screen pt-14">
      <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">App Stress Test</h1>
          <p className="text-neutral-400 text-lg">Enter description. Get 5 traffic lights.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="idea" className="sr-only">Your app idea</label>
          <textarea
            id="idea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe your app idea...\n\nWhat problem does it solve? Who is it for? How does it work? What's the business model?"
            rows={6}
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-4 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-600 focus:border-transparent resize-none"
            disabled={testing}
          />
          <button
            type="submit"
            disabled={!idea.trim() || testing}
            className="w-full bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-950 font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {testing ? "Stress testing..." : "Run Stress Test"}
          </button>
        </form>

        {result && (
          <div className="space-y-4 animate-fade-in">
            {STRESS_TESTS.map((test, i) => {
              const level = result[test.key];
              const light = LIGHTS.find((l) => l.level === level)!;
              return (
                <div key={test.key} className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 animate-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{test.emoji}</span>
                    <div className="flex-1">
                      <h3 className="font-medium text-lg">{test.label}</h3>
                      <p className="text-sm text-neutral-500">{test.desc}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        {LIGHTS.map((l) => (
                          <div
                            key={l.level}
                            className={`w-3 h-3 rounded-full transition-colors ${
                              l.level === level
                                ? `bg-${l.level}-400 shadow-[0_0_8px]_${l.level}-400`
                                : "bg-neutral-800"
                            }`}
                          />
                        ))}
                      </div>
                      <span className={`font-medium capitalize text-${level}-400`}>{light.label}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-neutral-400">{light.desc}</p>
                </div>
              );
            })}

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center">
              <p className="text-sm text-neutral-500 uppercase tracking-wide mb-2">Overall Assessment</p>
              <p className="text-lg text-neutral-300">
                {Object.values(result).filter((v) => v === "red").length >= 3
                  ? "⚠️ High risk — reconsider or de-risk first"
                  : Object.values(result).filter((v) => v === "red").length >= 1
                  ? "⚡ Proceed with caution — address red flags"
                  : Object.values(result).filter((v) => v === "yellow").length >= 3
                  ? "📋 Mixed signals — validate assumptions"
                  : "✅ Promising — worth building an MVP"}
              </p>
            </div>

            <button onClick={handleReset} className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors">
              Test another idea
            </button>
          </div>
        )}

        <footer className="text-center text-neutral-600 text-sm pt-8 border-t border-neutral-800">
          <p>Rates: Competition • Feasibility • MVP Size • Marketability • Risk. No business plan. Just 5 lights.</p>
        </footer>
      </main>
    </div>
  );
}