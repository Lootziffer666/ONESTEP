"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tools = [
  { href: "/tools/prompt-shrinker", name: "Prompt Shrinker", short: "Shrink" },
  { href: "/tools/readme-doctor", name: "README Doctor", short: "README" },
  { href: "/tools/mvp-guillotine", name: "MVP Guillotine", short: "MVP" },
  { href: "/tools/feature-funeral", name: "Feature Funeral", short: "Funeral" },
  { href: "/tools/decision-compass", name: "Decision Compass", short: "Compass" },
  { href: "/tools/friction-detector", name: "Friction Detector", short: "Friction" },
  { href: "/tools/github-landing", name: "GitHub Landing", short: "Landing" },
  { href: "/tools/ai-stack-recommender", name: "AI Stack Recommender", short: "AI Stack" },
  { href: "/tools/app-stress-test", name: "App Stress Test", short: "Stress" },
  { href: "/tools/copywriter-dice", name: "Copywriter Dice", short: "Dice" },
  { href: "/tools/one-next-step", name: "One Next Step", short: "Step" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-neutral-950/80 backdrop-blur-sm border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="font-mono text-lg font-medium text-neutral-50 hover:text-neutral-300 transition-colors">
            Toolbox
          </Link>
          <div className="hidden md:flex items-center gap-1 overflow-x-auto pb-1 px-2">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className={`whitespace-nowrap px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  pathname === tool.href
                    ? "bg-neutral-800 text-neutral-50 shadow-sm"
                    : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900"
                }`}
              >
                {tool.short}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}