"use client";

import { useState, FormEvent } from "react";

const FRICTION_TYPES = [
  { type: "clicks", label: "Unnecessary Clicks", emoji: "🔴", color: "red", desc: "Steps that could be combined or eliminated" },
  { type: "context", label: "Context Switches", emoji: "🟡", color: "yellow", desc: "Jumping between tools, tabs, or mental models" },
  { type: "automate", label: "Automatable", emoji: "🟢", color: "green", desc: "Manual work that scripts/tools could handle" },
];

const DETECTION_PATTERNS = {
  clicks: [
    "click", "navigate", "open", "go to", "switch to", "tab", "menu", "dropdown", "dialog", "modal", "confirm", "next", "submit", "save", "apply",
  ],
  context: [
    "copy", "paste", "switch", "between", "tool", "app", "window", "terminal", "browser", "editor", "slack", "email", "jira", "notion", "figma", "github",
  ],
  automate: [
    "manually", "repeat", "every time", "daily", "weekly", "copy-paste", "rename", "format", "lint", "test", "build", "deploy", "migrate", "backup", "export", "import", "generate",
  ],
};

function detectFriction(text: string) {
  const lower = text.toLowerCase();
  const results = { clicks: [] as string[], context: [] as string[], automate: [] as string[] };
  
  for (const [type, patterns] of Object.entries(DETECTION_PATTERNS)) {
    for (const pattern of patterns) {
      if (lower.includes(pattern)) {
        results[type as keyof typeof results].push(pattern);
      }
    }
  }
  
  return results;
}

export default function FrictionDetector() {
  const [workflow, setWorkflow] = useState("");
  const [result, setResult] = useState<ReturnType<typeof detectFriction> | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!workflow.trim() || analyzing) return;

    setAnalyzing(true);
    setTimeout(() => {
      setResult(detectFriction(workflow));
      setAnalyzing(false);
    }, 600);
  };

  const handleReset = () => {
    setWorkflow("");
    setResult(null);
  };

  return (
    <div className="min-h-screen pt-14">
      <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">Friction Detector</h1>
          <p className="text-neutral-400 text-lg">Describe a workflow. Get UX review as chat.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="workflow" className="sr-only">Your workflow</label>
          <textarea
            id="workflow"
            value={workflow}
            onChange={(e) => setWorkflow(e.target.value)}
            placeholder="Describe your workflow step by step... e.g. Open Jira, copy ticket ID, switch to terminal, create branch, push, open GitHub, create PR, copy link, paste in Slack, wait for review..."
            rows={6}
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-4 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-600 focus:border-transparent resize-none"
            disabled={analyzing}
          />
          <button
            type="submit"
            disabled={!workflow.trim() || analyzing}
            className="w-full bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-950 font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {analyzing ? "Detecting friction..." : "Detect Friction"}
          </button>
        </form>

        {result && (
          <div className="space-y-6 animate-fade-in">
            {FRICTION_TYPES.map((friction) => {
              const items = result[friction.type as keyof typeof result];
              if (items.length === 0) return null;
              
              return (
                <section key={friction.type}>
                  <h2 className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{friction.emoji}</span>
                    <span className="font-medium text-neutral-50 capitalize">{friction.label}</span>
                    <span className="text-xs px-2 py-0.5 bg-neutral-800 rounded font-mono">{items.length}</span>
                  </h2>
                  <p className="text-sm text-neutral-500 mb-3">{friction.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {[...new Set(items)].map((item, i) => (
                      <span key={i} className="px-3 py-1.5 bg-neutral-900 border border-neutral-700 rounded-lg text-sm font-mono text-neutral-300 animate-slide-up" style={{ animationDelay: `${i * 30}ms` }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </section>
              );
            })}
            
            {Object.values(result).every((arr) => arr.length === 0) && (
              <div className="text-center py-12 text-neutral-500">
                <span className="text-4xl block mb-2">🎉</span>
                <p>No obvious friction detected. Your workflow is smooth!</p>
              </div>
            )}

            <button onClick={handleReset} className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors">
              Analyze another workflow
            </button>
          </div>
        )}

        <footer className="text-center text-neutral-600 text-sm pt-8 border-t border-neutral-800">
          <p>Marks: 🔴 unnecessary clicks • 🟡 context switches • 🟢 automatable spots. UX review as chat.</p>
        </footer>
      </main>
    </div>
  );
}