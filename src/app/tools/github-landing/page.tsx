"use client";

import { useState, FormEvent } from "react";

const LANDING_SECTIONS = [
  { key: "hero", label: "Hero", required: true },
  { key: "problem", label: "Problem", required: true },
  { key: "solution", label: "Solution", required: true },
  { key: "features", label: "Features", required: true },
  { key: "demo", label: "Demo/Screenshots", required: false },
  { key: "testimonials", label: "Testimonials", required: false },
  { key: "pricing", label: "Pricing", required: false },
  { key: "faq", label: "FAQ", required: true },
  { key: "cta", label: "Final CTA", required: true },
  { key: "footer", label: "Footer", required: true },
];

const GENERATED_COPY = {
  hero: {
    headline: "{RepoName} — {OneLiner}",
    subhead: "Stop {painPoint}. Start {benefit}.",
    cta: "Get Started Free",
  },
  problem: "Developers waste hours {painPoint}. Existing tools are {flaw}.",
  solution: "{RepoName} {verb} your {noun} so you can {outcome}. No {friction}. Just {value}.",
  features: [
    "🚀 {Feature 1} — {benefit}",
    "⚡ {Feature 2} — {benefit}",
    "🔒 {Feature 3} — {benefit}",
    "📊 {Feature 4} — {benefit}",
  ],
  faq: [
    { q: "Is {RepoName} free?", a: "Yes, {RepoName} is MIT licensed and free to use." },
    { q: "What languages does it support?", a: "Currently {languages}. More coming soon." },
    { q: "Can I self-host?", a: "Absolutely. Deploy to your own infrastructure." },
    { q: "How do I contribute?", a: "See CONTRIBUTING.md. We welcome PRs!" },
  ],
};

export default function GitHubLanding() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<{
    name: string;
    description: string;
    stars: number;
    language: string;
    sections: Record<string, string>;
  } | null>(null);
  const [generating, setGenerating] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim() || generating) return;

    setGenerating(true);
    setTimeout(() => {
      const match = url.match(/github\.com\/([^\/]+)\/([^\/\?]+)/);
      const owner = match?.[1] || "owner";
      const repo = match?.[2] || "repo";
      
      const sections: Record<string, string> = {};
      LANDING_SECTIONS.forEach((s) => {
        if (GENERATED_COPY[s.key as keyof typeof GENERATED_COPY]) {
          const copy = GENERATED_COPY[s.key as keyof typeof GENERATED_COPY];
          if (Array.isArray(copy)) {
            sections[s.key] = copy.map((c) => c.replace("{RepoName}", repo)).join("\n\n");
          } else {
            sections[s.key] = (copy as string).replace("{RepoName}", repo);
          }
        }
      });

      setResult({
        name: repo,
        description: `A ${["tool", "library", "framework", "CLI", "app"][Math.floor(Math.random() * 5)]} for developers`,
        stars: Math.floor(Math.random() * 5000),
        language: ["TypeScript", "Python", "Go", "Rust", "JavaScript"][Math.floor(Math.random() * 5)],
        sections,
      });
      setGenerating(false);
    }, 1000);
  };

  const handleReset = () => {
    setUrl("");
    setResult(null);
  };

  return (
    <div className="min-h-screen pt-14">
      <main className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">GitHub Landing Generator</h1>
          <p className="text-neutral-400 text-lg">Paste a repo link. Get a landing page structure.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="repo" className="sr-only">GitHub repo URL</label>
          <input
            id="repo"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://github.com/owner/repo"
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-4 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-600 focus:border-transparent"
            disabled={generating}
          />
          <button
            type="submit"
            disabled={!url.trim() || generating}
            className="w-full bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-950 font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {generating ? "Generating..." : "Generate Landing Page"}
          </button>
        </form>

        {result && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-neutral-800 rounded-lg flex items-center justify-center font-mono text-2xl">
                  📦
                </div>
                <div>
                  <h2 className="text-xl font-medium">{result.name}</h2>
                  <p className="text-neutral-400 text-sm">{result.description}</p>
                </div>
                <div className="ml-auto flex items-center gap-4 text-sm text-neutral-500">
                  <span className="flex items-center gap-1">⭐ {result.stars.toLocaleString()}</span>
                  <span className="px-2 py-1 bg-neutral-800 rounded font-mono">{result.language}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {LANDING_SECTIONS.map((section) => (
                <div key={section.key} className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
                  <div className="bg-neutral-800/50 px-4 py-3 border-b border-neutral-800 flex items-center justify-between">
                    <h3 className="font-medium capitalize">{section.label}</h3>
                    <span className={`px-2 py-0.5 text-xs rounded font-mono ${section.required ? "bg-green-900/30 text-green-400" : "bg-yellow-900/30 text-yellow-400"}`}>
                      {section.required ? "Required" : "Optional"}
                    </span>
                  </div>
                  <div className="p-4 font-mono text-sm text-neutral-300 whitespace-pre-wrap bg-neutral-950">
                    {result.sections[section.key] || "Add content for this section"}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
              <h3 className="font-medium mb-3">Screenshot Placeholders</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                [["hero", "Hero Section"], ["dashboard", "Dashboard"], ["feature", "Key Feature"], ["mobile", "Mobile View"], ["code", "Code Example"], ["team", "Team Page"]].map(([id, label]) => (
                  <div key={id} className="aspect-video bg-neutral-800 border border-neutral-700 rounded-lg flex items-center justify-center text-neutral-500 font-mono text-sm">
                    [Screenshot: {label}]
                  </div>
                ))}
              </div>
            </div>

            <button onClick={handleReset} className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors">
              Generate another
            </button>
          </div>
        )}

        <footer className="text-center text-neutral-600 text-sm pt-8 border-t border-neutral-800">
          <p>Generates: Hero, Problem, Solution, Features, Demo, FAQ, CTA, Footer + screenshot placeholders.</p>
        </footer>
      </main>
    </div>
  );
}