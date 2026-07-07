"use client";

import { useState, FormEvent } from "react";

const QUESTIONS = [
  {
    id: "primary",
    label: "What's your primary use case?",
    options: [
      { value: "coding", label: "Writing/debugging code" },
      { value: "writing", label: "Content writing/editing" },
      { value: "analysis", label: "Data analysis/research" },
      { value: "creative", label: "Creative/brainstorming" },
      { value: "learning", label: "Learning new topics" },
    ],
  },
  {
    id: "budget",
    label: "Monthly budget for AI tools?",
    options: [
      { value: "free", label: "Free only" },
      { value: "low", label: "$10-30/mo" },
      { value: "medium", label: "$30-100/mo" },
      { value: "high", label: "$100+/mo" },
    ],
  },
  {
    id: "privacy",
    label: "How important is data privacy?",
    options: [
      { value: "critical", label: "Critical — local/self-hosted only" },
      { value: "important", label: "Important — prefer privacy-focused" },
      { value: "moderate", label: "Moderate — okay with cloud" },
      { value: "low", label: "Low — convenience first" },
    ],
  },
  {
    id: "workflow",
    label: "Where do you work most?",
    options: [
      { value: "ide", label: "In IDE (VS Code, Cursor, etc.)" },
      { value: "browser", label: "In browser/chat UI" },
      { value: "terminal", label: "In terminal/CLI" },
      { value: "design", label: "In design tools (Figma)" },
      { value: "mixed", label: "Across multiple contexts" },
    ],
  },
  {
    id: "team",
    label: "Team or solo?",
    options: [
      { value: "solo", label: "Solo" },
      { value: "small", label: "Small team (2-10)" },
      { value: "large", label: "Large team (10+)" },
    ],
  },
];

const TOOLS = [
  {
    id: "claude",
    name: "Claude",
    category: "General Purpose",
    tags: ["coding", "writing", "analysis", "creative"],
    budget: ["medium", "high"],
    privacy: ["moderate", "low"],
    workflow: ["browser", "mixed"],
    reason: "Best reasoning, largest context window, excellent for complex tasks",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "General Purpose",
    tags: ["coding", "writing", "creative", "learning"],
    budget: ["free", "low", "medium", "high"],
    privacy: ["moderate", "low"],
    workflow: ["browser", "mixed"],
    reason: "Most versatile, plugins, GPT-4o, great all-rounder",
  },
  {
    id: "gemini",
    name: "Gemini",
    category: "General Purpose",
    tags: ["coding", "analysis", "learning"],
    budget: ["free", "low"],
    privacy: ["moderate", "low"],
    workflow: ["browser", "mixed"],
    reason: "Free tier generous, huge context, strong at multimodal",
  },
  {
    id: "kiro",
    name: "Kiro",
    category: "Coding Agent",
    tags: ["coding"],
    budget: ["low", "medium"],
    privacy: ["important", "moderate"],
    workflow: ["ide", "terminal"],
    reason: "Agentic coding in your IDE, strong at refactoring & tests",
  },
  {
    id: "codex",
    name: "Codex",
    category: "Coding Agent",
    tags: ["coding"],
    budget: ["medium", "high"],
    privacy: ["moderate", "low"],
    workflow: ["terminal", "browser"],
    reason: "Autonomous coding agent, runs in cloud sandboxes",
  },
  {
    id: "figma",
    name: "Figma AI",
    category: "Design",
    tags: ["creative", "design"],
    budget: ["low", "medium", "high"],
    privacy: ["moderate", "low"],
    workflow: ["design"],
    reason: "Native design workflow, prototyping, handoff",
  },
  {
    id: "github",
    name: "GitHub Copilot",
    category: "Coding Assistant",
    tags: ["coding"],
    budget: ["low", "medium"],
    privacy: ["moderate", "low"],
    workflow: ["ide"],
    reason: "Best IDE integration, inline completions, chat in editor",
  },
];

function scoreTool(tool: typeof TOOLS[0], answers: Record<string, string>) {
  let score = 0;
  
  if (tool.tags.includes(answers.primary)) score += 10;
  if (tool.budget.includes(answers.budget)) score += 8;
  if (tool.privacy.includes(answers.privacy)) score += 6;
  if (tool.workflow.includes(answers.workflow) || tool.workflow.includes("mixed")) score += 7;
  
  return score;
}

export default function AIStackRecommender() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<typeof TOOLS | null>(null);
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleOptionSelect = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (step < QUESTIONS.length - 1) {
      setTimeout(() => setStep((s) => s + 1), 150);
    } else {
      setSubmitted(true);
    }
  };

  const handleSubmit = () => {
    const scored = TOOLS.map((t) => ({ ...t, score: scoreTool(t, answers) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
    setResult(scored);
  };

  const handleReset = () => {
    setAnswers({});
    setResult(null);
    setStep(0);
    setSubmitted(false);
  };

  if (submitted && !result) {
    handleSubmit();
  }

  if (result) {
    return (
      <div className="min-h-screen pt-14">
        <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
          <header className="text-center space-y-2">
            <h1 className="text-4xl md:text-5xl font-light tracking-tight">AI Stack Recommender</h1>
            <p className="text-neutral-400 text-lg">Your personalized AI toolkit</p>
          </header>

          <div className="space-y-4 animate-fade-in">
            {result.map((tool, i) => (
              <div key={tool.id} className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 animate-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-neutral-800 rounded-xl flex items-center justify-center font-mono text-2xl flex-shrink-0">
                    {tool.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-medium">{tool.name}</h3>
                      <span className="px-2 py-0.5 text-xs bg-neutral-800 rounded font-mono">{tool.category}</span>
                    </div>
                    <p className="text-neutral-400 mb-4">{tool.reason}</p>
                    <div className="flex flex-wrap gap-2">
                      {["coding", "writing", "analysis", "creative", "learning", "design"].filter((t) => tool.tags.includes(t)).map((tag) => (
                        <span key={tag} className="px-2 py-0.5 text-xs bg-neutral-800 rounded font-mono text-neutral-500">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={handleReset} className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors">
            Retake questionnaire
          </button>
        </main>
      </div>
    );
  }

  const currentQuestion = QUESTIONS[step];

  return (
    <div className="min-h-screen pt-14">
      <main className="max-w-xl mx-auto px-4 py-12 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">AI Stack Recommender</h1>
          <p className="text-neutral-400 text-lg">Answer 5 questions. Get your stack.</p>
        </header>

        <div className="mb-8">
          <div className="flex gap-1 mb-2">
            {QUESTIONS.map((_, i) => (
              <div key={i} className={`flex-1 h-1.5 rounded ${i < step ? "bg-neutral-50" : i === step ? "bg-neutral-300" : "bg-neutral-800"}`} />
            ))}
          </div>
          <p className="text-center text-sm text-neutral-500">Question {step + 1} of {QUESTIONS.length}</p>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 animate-fade-in">
          <h2 className="text-xl font-medium mb-6 text-center">{currentQuestion.label}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQuestion.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleOptionSelect(currentQuestion.id, opt.value)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  answers[currentQuestion.id] === opt.value
                    ? "border-neutral-300 bg-neutral-800 text-neutral-50"
                    : "border-neutral-700 hover:border-neutral-500 text-neutral-300"
                }`}
              >
                <p className="font-medium">{opt.label}</p>
                <p className="text-xs text-neutral-500 mt-1">{opt.value}</p>
              </button>
            ))}
          </div>
        </div>

        {step > 0 && (
          <button onClick={() => setStep((s) => s - 1)} className="w-full text-neutral-400 hover:text-neutral-300 text-sm font-medium py-2 transition-colors">
            Back
          </button>
        )}
      </main>
    </div>
  );
}