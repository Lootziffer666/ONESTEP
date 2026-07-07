"use client";

import { useState, FormEvent } from "react";

const STATES = [
  {
    name: "Stable",
    emoji: "🟢",
    description: "Things are working. No immediate action needed.",
    step: "Keep doing what works. Review in 2 weeks.",
  },
  {
    name: "Adapting",
    emoji: "🟡",
    description: "Signals are shifting. Adjust course slightly.",
    step: "Identify the one metric that changed. Run one experiment to test your hypothesis.",
  },
  {
    name: "Act Now",
    emoji: "🔴",
    description: "Critical window. Delay = damage.",
    step: "Drop everything else. Fix the single biggest blocker today. Communicate status to stakeholders.",
  },
  {
    name: "Failed",
    emoji: "⚫",
    description: "This path is done. Accept and redirect.",
    step: "Write down what you learned. Kill the project. Reallocate resources to the next bet by EOD.",
  },
];

const SCENARIO_KEYWORDS = {
  Stable: ["running smoothly", "on track", "steady", "consistent", "working well", "no issues", "predictable", "maintenance mode"],
  Adapting: ["changing", "shift", "pivot", "adjust", "tweak", "optimize", "improve", "evolving", "new competitor", "market change"],
  "Act Now": ["urgent", "crisis", "broken", "down", "blocked", "deadline", "emergency", "fire", "critical", "asap", "immediately", "losing"],
  Failed: ["dead", "failed", "shut down", "give up", "impossible", "waste", "sunk cost", "no hope", "abandon", "quit", "cancel"],
};

function classifySituation(text: string) {
  const lower = text.toLowerCase();
  let scores = { Stable: 0, Adapting: 0, "Act Now": 0, Failed: 0 };
  
  for (const [state, keywords] of Object.entries(SCENARIO_KEYWORDS)) {
    for (const kw of keywords) {
      if (lower.includes(kw)) scores[state as keyof typeof scores] += 1;
    }
  }
  
  const maxState = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return maxState as keyof typeof STATES[number];
}

export default function DecisionCompass() {
  const [situation, setSituation] = useState("");
  const [result, setResult] = useState<typeof STATES[0] | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!situation.trim() || analyzing) return;

    setAnalyzing(true);
    setTimeout(() => {
      const stateName = classifySituation(situation);
      const state = STATES.find((s) => s.name === stateName) || STATES[0];
      setResult(state);
      setAnalyzing(false);
    }, 700);
  };

  const handleReset = () => {
    setSituation("");
    setResult(null);
  };

  return (
    <div className="min-h-screen pt-14">
      <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">Decision Compass</h1>
          <p className="text-neutral-400 text-lg">Describe your situation. Get one state. One step.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="situation" className="sr-only">Your situation</label>
          <textarea
            id="situation"
            value={situation}
            onChange={(e) => setSituation(e.target.value)}
            placeholder="Two sentences. What's happening?"
            rows={3}
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-4 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-600 focus:border-transparent resize-none"
            disabled={analyzing}
          />
          <button
            type="submit"
            disabled={!situation.trim() || analyzing}
            className="w-full bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-950 font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {analyzing ? "Orienting..." : "Show me the way"}
          </button>
        </form>

        {result && (
          <div className="space-y-4 animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-neutral-800 to-neutral-900 rounded-xl p-[1px]" />
              <div className="relative bg-neutral-950 rounded-xl p-6 md:p-8 border border-neutral-800 text-center">
                <span className="text-5xl md:text-7xl block mb-4">{result.emoji}</span>
                <h2 className="text-3xl md:text-4xl font-light text-neutral-100 mb-3">{result.name}</h2>
                <p className="text-neutral-400 text-lg mb-6">{result.description}</p>
                <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 text-left">
                  <p className="text-xs text-neutral-500 uppercase tracking-wide mb-2">Your one next step</p>
                  <p className="text-lg text-neutral-100 font-medium">{result.step}</p>
                </div>
              </div>
            </div>
            <p className="text-center text-neutral-500 text-sm tracking-wide uppercase">No todo list. No ten tips. Just one step.</p>
            <button onClick={handleReset} className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors">
              Reassess
            </button>
          </div>
        )}

        <footer className="text-center text-neutral-600 text-sm pt-8 border-t border-neutral-800">
          <p>States: Stable • Adapting • Act Now • Failed. Uncertainty reduction, not information addition.</p>
        </footer>
      </main>
    </div>
  );
}