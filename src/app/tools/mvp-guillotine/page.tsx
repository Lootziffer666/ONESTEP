"use client";

import { useState, FormEvent } from "react";

const NOT_BUILD = [
  "Admin dashboard with charts you'll never look at",
  "Multi-tenant architecture from day one",
  "Custom authentication (use Clerk/Auth0/Supabase)",
  "Real-time everything (websockets, presence, live cursors)",
  "Plugin/extension system before you have users",
  "Complex permission matrix (RBAC/ABAC) for 3 roles",
  "Internationalization before product-market fit",
  "Microservices / distributed architecture",
  "Custom design system (use Tailwind + shadcn)",
  "AI-powered recommendations before you have data",
  "Mobile apps (wrap with Capacitor later if needed)",
  "Advanced analytics dashboard (use PostHog/Amplitude)",
  "Email template builder",
  "Workflow/automation engine",
  "White-labeling / theming",
  "Audit logs for everything",
  "Custom onboarding flows per persona",
  "Feature flags before you ship features",
];

const MUST_BUILD = [
  "One core user flow that solves the #1 pain point",
  "Auth + data persistence (Supabase/Firebase/Postgres)",
  "Landing page with clear value prop + CTA",
  "Way to get paid (Stripe/Paddle/Lemon Squeezy)",
  "Basic error handling & empty states",
  "One integration that unlocks distribution",
  "Feedback loop (support email / in-app widget)",
  "Deployment pipeline (Vercelopo/vercel/railway)",
];

export default function MvpGuillotine() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState<{ notBuild: string[]; mustBuild: string[] } | null>(null);
  const [guillotining, setGuillotining] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!idea.trim() || guillotining) return;

    setGuillotining(true);
    setTimeout(() => {
      const shuffledNot = [...NOT_BUILD].sort(() => Math.random() - 0.5).slice(0, 6);
      const shuffledMust = [...MUST_BUILD].sort(() => Math.random() - 0.5).slice(0, 4);
      setResult({ notBuild: shuffledNot, mustBuild: shuffledMust });
      setGuillotining(false);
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
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">MVP Guillotine</h1>
          <p className="text-neutral-400 text-lg">Describe your idea. Get what to cut and what to keep.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="idea" className="sr-only">Your idea</label>
          <textarea
            id="idea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe your startup idea in a few sentences..."
            rows={4}
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-4 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-600 focus:border-transparent resize-none"
            disabled={guillotining}
          />
          <button
            type="submit"
            disabled={!idea.trim() || guillotining}
            className="w-full bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-950 font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {guillotining ? "Guillotining..." : "Run the Guillotine"}
          </button>
        </form>

        {result && (
          <div className="space-y-6 animate-fade-in">
            <section>
              <h2 className="flex items-center gap-2 mb-4">
                <span className="text-red-400 text-2xl">🪓</span>
                <span className="font-medium text-neutral-50">You do NOT build this</span>
              </h2>
              <ul className="space-y-2">
                {result.notBuild.map((item, i) => (
                  <li key={i} className="bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-red-300 text-sm animate-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="flex items-center gap-2 mb-4">
                <span className="text-green-400 text-2xl">✅</span>
                <span className="font-medium text-neutral-50">This MUST go in MVP</span>
              </h2>
              <ul className="space-y-2">
                {result.mustBuild.map((item, i) => (
                  <li key={i} className="bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-green-300 text-sm animate-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <button onClick={handleReset} className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors">
              Guillotine another idea
            </button>
          </div>
        )}

        <footer className="text-center text-neutral-600 text-sm pt-8 border-t border-neutral-800">
          <p>Your own thinking as a webpage. Cut deep. Ship fast.</p>
        </footer>
      </main>
    </div>
  );
}