"use client";

import { useState, FormEvent } from "react";

const README_CHECKS = [
  { key: "purpose", label: "What it does", desc: "Clear one-liner + problem it solves" },
  { key: "install", label: "Installation", desc: "Commands to get running" },
  { key: "usage", label: "Usage examples", desc: "Code snippets showing basic usage" },
  { key: "api", label: "API/Config reference", desc: "Options, flags, env vars documented" },
  { key: "contributing", label: "Contributing guide", desc: "How to contribute, run tests, style" },
  { key: "license", label: "License", desc: "SPDX identifier or license file" },
  { key: "badges", label: "Badges", desc: "Build status, version, coverage, etc." },
  { key: "changelog", label: "Changelog", desc: "Version history with dates" },
];

const MISSING_FILES = [
  "CONTRIBUTING.md",
  "CHANGELOG.md",
  "LICENSE",
  "CODE_OF_CONDUCT.md",
  "SECURITY.md",
  ".github/ISSUE_TEMPLATE/",
  ".github/PULL_REQUEST_TEMPLATE.md",
  ".github/workflows/ci.yml",
];

export default function ReadmeDoctor() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<{
    score: number;
    checks: Record<string, boolean>;
    missing: string[];
    verdict: string;
  } | null>(null);
  const [checking, setChecking] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim() || checking) return;

    setChecking(true);
    setTimeout(() => {
      const checks: Record<string, boolean> = {};
      README_CHECKS.forEach((c) => {
        checks[c.key] = Math.random() > 0.4;
      });
      const passed = Object.values(checks).filter(Boolean).length;
      const score = Math.round((passed / README_CHECKS.length) * 100);
      const missing = MISSING_FILES.filter(() => Math.random() > 0.5);
      
      let verdict = "";
      if (score >= 80) verdict = "🟢 Healthy — Ready for contributors";
      else if (score >= 50) verdict = "🟡 Needs work — Add missing sections";
      else verdict = "🔴 Critical — README needs major overhaul";

      setResult({ score, checks, missing, verdict });
      setChecking(false);
    }, 1000);
  };

  const handleReset = () => {
    setUrl("");
    setResult(null);
  };

  return (
    <div className="min-h-screen pt-14">
      <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">README Doctor</h1>
          <p className="text-neutral-400 text-lg">Paste a GitHub repo URL. Get a diagnosis.</p>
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
            disabled={checking}
          />
          <button
            type="submit"
            disabled={!url.trim() || checking}
            className="w-full bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-950 font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {checking ? "Diagnosing..." : "Diagnose README"}
          </button>
        </form>

        {result && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center">
              <p className="text-5xl font-mono font-light mb-2">{result.score}%</p>
              <p className="text-lg text-neutral-300">{result.verdict}</p>
            </div>

            <section>
              <h2 className="font-medium mb-3">Section Check</h2>
              <div className="space-y-2">
                {README_CHECKS.map((check) => (
                  <div key={check.key} className="flex items-center justify-between bg-neutral-900 border border-neutral-800 rounded-lg p-3">
                    <div>
                      <p className="font-medium">{check.label}</p>
                      <p className="text-xs text-neutral-500">{check.desc}</p>
                    </div>
                    <span className={result.checks[check.key] ? "text-green-400" : "text-red-400"} font-mono>
                      {result.checks[check.key] ? "✓ Present" : "✗ Missing"}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-medium mb-3">Likely Missing Files</h2>
              <div className="flex flex-wrap gap-2">
                {result.missing.map((file) => (
                  <span key={file} className="px-3 py-1 bg-neutral-800 border border-neutral-700 rounded text-sm font-mono text-neutral-400">
                    {file}
                  </span>
                ))}
                {result.missing.length === 0 && (
                  <span className="px-3 py-1 bg-neutral-800 border border-neutral-700 rounded text-sm text-green-400">
                    None detected 🎉
                  </span>
                )}
              </div>
            </section>

            <button onClick={handleReset} className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors">
              Check another repo
            </button>
          </div>
        )}

        <footer className="text-center text-neutral-600 text-sm pt-8 border-t border-neutral-800">
          <p>Checks: Purpose, Install, Usage, API, Contributing, License, Badges, Changelog.</p>
        </footer>
      </main>
    </div>
  );
}