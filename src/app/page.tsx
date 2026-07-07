import Link from "next/link";

const tools = [
  {
    href: "/tools/prompt-shrinker",
    name: "Prompt Shrinker",
    tagline: "Paste your prompt. Get 40% of the tokens back.",
    description: "Removes repetitions, condenses phrasing, preserves meaning. Shows token savings.",
    icon: "✂️",
  },
  {
    href: "/tools/readme-doctor",
    name: "README Doctor",
    tagline: "Paste a GitHub link. Get a diagnosis.",
    description: "Answers: What does it do? What's missing? Would I understand it? Which files are missing? How presentable is it?",
    icon: "🩺",
  },
  {
    href: "/tools/mvp-guillotine",
    name: "MVP Guillotine",
    tagline: "Describe your idea. Get what to cut and what to keep.",
    description: "Returns: 'You do NOT build this' and 'This MUST go in MVP'. Your own thinking as a webpage.",
    icon: "🪓",
  },
  {
    href: "/tools/feature-funeral",
    name: "Feature Funeral ⚰️",
    tagline: "List your features. It tells you what to kill.",
    description: "Says 'Cut it' until only what belongs in v0 remains. Founders need exactly this.",
    icon: "⚰️",
  },
  {
    href: "/tools/decision-compass",
    name: "Decision Compass",
    tagline: "Describe your situation. Get one state. One step.",
    description: "Maps to: Stable / Adapting / Act Now / Failed. No todo list. No 10 tips. Just one next step.",
    icon: "🧭",
  },
  {
    href: "/tools/friction-detector",
    name: "Friction Detector",
    tagline: "Describe a workflow. Get UX review as chat.",
    description: "Marks: 🔴 unnecessary clicks, 🟡 context switches, 🟢 automatable spots.",
    icon: "🔍",
  },
  {
    href: "/tools/github-landing",
    name: "GitHub Landing Generator",
    tagline: "Paste a repo link. Get a landing page.",
    description: "Generates: Hero, FAQ, Features, Screenshot placeholders. Makes open source presentable.",
    icon: "🚀",
  },
  {
    href: "/tools/ai-stack-recommender",
    name: "AI Stack Recommender",
    tagline: "Answer 5 questions. Get your stack.",
    description: "Recommends: Claude, ChatGPT, Gemini, Kiro, Codex, Figma, GitHub — with reasoning.",
    icon: "🤖",
  },
  {
    href: "/tools/app-stress-test",
    name: "App Idea Stress Test",
    tagline: "Enter description. Get 5 traffic lights.",
    description: "Rates: Competition, Feasibility, MVP size, Marketability, Risk. No business plan. Just 5 lights.",
    icon: "🚦",
  },
  {
    href: "/tools/copywriter-dice",
    name: "Copywriter Dice",
    tagline: "Enter 3 words. Get 4 ideas.",
    description: "Returns: Game idea, Story, App idea, Pitch. Your copywriter as a mini-version.",
    icon: "🎲",
  },
  {
    href: "/tools/one-next-step",
    name: "One Next Step",
    tagline: "Describe chaos in 2 sentences. Get 1 step.",
    description: "No todo app. No project management. Just: 'The one step you should take now.' Then: 'Ignore everything else.'",
    icon: "🎯",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 pt-14">
      <main className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <header className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6">
            Toolbox
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Eleven small, sharp tools for thinking, building, and deciding. Each does one thing well.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group relative bg-neutral-900 border border-neutral-800 hover:border-neutral-700 rounded-xl p-6 transition-all hover:shadow-xl hover:shadow-neutral-950/50"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl md:text-4xl flex-shrink-0">{tool.icon}</span>
                <div className="flex-1 min-w-0">
                  <h2 className="font-medium text-lg md:text-xl text-neutral-50 group-hover:text-neutral-100 transition-colors">
                    {tool.name}
                  </h2>
                  <p className="text-sm text-neutral-400 mt-1 font-mono">{tool.tagline}</p>
                  <p className="text-sm text-neutral-500 mt-3 line-clamp-3">{tool.description}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-neutral-800/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />
            </Link>
          ))}
        </div>

        <footer className="mt-20 text-center text-neutral-500 text-sm border-t border-neutral-800 pt-8">
          <p>No accounts. No tracking. No noise. Just tools.</p>
        </footer>
      </main>
    </div>
  );
}