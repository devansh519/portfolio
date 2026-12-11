"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const isDark =
      saved === "dark" ||
      (saved !== "light" && document.documentElement.classList.contains("dark"));
    const resolved: Theme = isDark ? "dark" : "light";
    document.documentElement.classList.toggle("dark", resolved === "dark");
    setTheme(resolved);
  }, []);

  function applyTheme(nextTheme: Theme) {
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
    setTheme(nextTheme);
  }

  async function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const doc = document as ViewTransitionDocument;

    if (prefersReducedMotion || typeof doc.startViewTransition !== "function") {
      if (!prefersReducedMotion) {
        document.documentElement.classList.add("theme-transition-fallback");
        window.setTimeout(() => {
          document.documentElement.classList.remove("theme-transition-fallback");
        }, 360);
      }
      applyTheme(nextTheme);
      return;
    }

    const buttonRect = event.currentTarget.getBoundingClientRect();
    const x =
      event.clientX > 0 ? event.clientX : buttonRect.left + buttonRect.width / 2;
    const y =
      event.clientY > 0 ? event.clientY : buttonRect.top + buttonRect.height / 2;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    try {
      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          applyTheme(nextTheme);
        });
      });

      await transition.ready;

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 620,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    } catch {
      applyTheme(nextTheme);
    }
  }

  return (
    <button
      type="button"
      data-magnetic
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
      <Moon className="block h-4 w-4 dark:hidden" aria-hidden="true" />
    </button>
  );
}
