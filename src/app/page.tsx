"use client";

import { useState, FormEvent } from "react";

const STEPS = [
  "Write the one sentence that defines what done looks like.",
  "Open a blank document and write the worst possible first paragraph.",
  "Set a timer for 10 minutes. Do the smallest possible part.",
  "Delete the three things that don't matter right now.",
  "Ask one person the one question that unblocks you.",
  "Draw the ugliest possible diagram of what you're building.",
  "Write the email you're afraid to send. Don't send it yet.",
  "Pick the one task that makes the rest irrelevant. Do only that.",
  "Close every tab except the one that matters right now.",
  "Say no to the thing you said yes to out of guilt.",
  "Open the terminal. Run the command you've been avoiding.",
  "Write down the one number that tells you if this works.",
  "Cancel the meeting that doesn't have an agenda.",
  "Move the hardest task to 9 AM tomorrow. Sleep now.",
  "Delete the file you haven't touched in 6 months.",
  "Ask: what would I do if I only had 2 hours?",
  "Send the message you've rewritten 5 times. Send it now.",
  "Pick one. Ship it. Fix it later.",
];

export default function Home() {
  const [chaos, setChaos] = useState("");
  const [step, setStep] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!chaos.trim() || submitting) return;

    setSubmitting(true);
    setTimeout(() => {
      const sentences = chaos.split(/[.!?]+/).filter((s) => s.trim().length > 0);
      const idx = sentences.length % STEPS.length;
      setStep(STEPS[idx]);
      setSubmitting(false);
    }, 800);
  };

  const handleReset = () => {
    setChaos("");
    setStep(null);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-neutral-50">
            One Next Step
          </h1>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Describe your chaos in two sentences. Get exactly one next step. Ignore everything else.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="chaos" className="sr-only">
            Your chaos
          </label>
          <textarea
            id="chaos"
            value={chaos}
            onChange={(e) => setChaos(e.target.value)}
            placeholder="Two sentences. Maximum chaos."
            rows={3}
            className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-4 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-600 focus:border-transparent resize-none transition-all"
            maxLength={500}
            disabled={submitting || !!step}
          />
          <p className="text-right text-sm text-neutral-500">
            {chaos.length}/500
          </p>
          <button
            type="submit"
            disabled={!chaos.trim() || submitting || !!step}
            className="w-full bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-950 font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-neutral-300 focus:ring-offset-2 focus:ring-offset-neutral-950"
          >
            {submitting ? "Thinking..." : step ? "Done" : "Give me one step"}
          </button>
        </form>

        {step && (
          <div className="space-y-4 animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-neutral-800 to-neutral-900 rounded-xl p-[1px]" />
              <div className="relative bg-neutral-950 rounded-xl p-6 md:p-8 border border-neutral-800">
                <p className="text-2xl md:text-3xl lg:text-4xl font-light text-neutral-100 leading-tight text-center">
                  {step}
                </p>
              </div>
            </div>
            <p className="text-center text-neutral-500 text-sm tracking-wide uppercase">
              Ignore everything else
            </p>
            <button
              onClick={handleReset}
              className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors"
            >
              Start over
            </button>
          </div>
        )}

        <footer className="text-center text-neutral-600 text-sm pt-8 border-t border-neutral-800">
          <p>No account. No history. No noise.</p>
        </footer>
      </div>
    </main>
  );
}
