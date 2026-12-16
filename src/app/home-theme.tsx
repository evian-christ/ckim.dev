"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

const storageKey = "ckim-home-theme";

export default function HomeTheme({ children, className }: {
  children: ReactNode;
  className: string;
}) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    try {
      setIsDark(localStorage.getItem(storageKey) === "dark");
    } catch {
      // The toggle still works if browser storage is unavailable.
    }
  }, []);

  function toggleTheme() {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    try {
      localStorage.setItem(storageKey, nextIsDark ? "dark" : "light");
    } catch {
      // Keep the current selection for this visit.
    }
  }

  const label = isDark ? "Switch to light mode" : "Switch to dark mode";
  const Icon = isDark ? Sun : Moon;

  return (
    <main
      data-theme={isDark ? "dark" : "light"}
      className={`${className} min-h-screen bg-[var(--home-bg)] px-6 py-16 text-base text-[color:var(--home-text)] [--home-bg:#fff] [--home-text:#171717] [--home-muted:#6e6e6e] [--home-hover:#f5f5f5] data-[theme=dark]:[--home-bg:#141414] data-[theme=dark]:[--home-text:#ededed] data-[theme=dark]:[--home-muted:#a3a3a3] data-[theme=dark]:[--home-hover:#262626] data-[theme=dark]:[color-scheme:dark] motion-safe:transition-colors motion-safe:duration-300 motion-safe:[&_:is(a,button,p,span)]:transition-colors motion-safe:[&_:is(a,button,p,span)]:duration-300 sm:py-24`}
    >
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        title={label}
        className="fixed top-3 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-md bg-[var(--home-bg)] text-[color:var(--home-muted)] hover:bg-[var(--home-hover)] hover:text-[color:var(--home-text)] focus-visible:outline-2 sm:top-5 sm:right-5"
      >
        <Icon aria-hidden="true" size={20} />
      </button>
      {children}
    </main>
  );
}
