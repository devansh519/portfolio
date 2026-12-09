"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { profile, navigation } = siteContent;

  useEffect(() => {
    const updateActiveAndScrollState = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 10);

      if (scrollY < 48) {
        setActiveSection("about");
        return;
      }

      const reachedBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24;

      if (reachedBottom && document.getElementById("contact")) {
        setActiveSection("contact");
        return;
      }

      const offset = 150;
      let current = "about";

      for (const item of navigation) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    updateActiveAndScrollState();
    window.addEventListener("scroll", updateActiveAndScrollState, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveAndScrollState);

    return () => {
      window.removeEventListener("scroll", updateActiveAndScrollState);
      window.removeEventListener("resize", updateActiveAndScrollState);
    };
  }, [navigation]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function handleNavClick(sectionId: string) {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-3 z-40 sm:top-4">
      <Container>
        <div
          className={`flex items-center justify-between gap-2 rounded-full border border-border bg-surface/92 px-3.5 py-1.5 backdrop-blur-md transition-all duration-200 sm:px-5 ${
            isScrolled
              ? "shadow-md shadow-[#192e50]/8 dark:shadow-black/35"
              : "shadow-xs shadow-[#192e50]/4 dark:shadow-none"
          }`}
        >
          {/* Left: Text Monogram + Brand */}
          <Link
            href="#about"
            onClick={() => handleNavClick("about")}
            className="inline-flex shrink-0 items-center gap-2 rounded-full px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="font-display text-xl font-extrabold tracking-tight text-foreground leading-none">
              D<span className="text-accent">.</span>
            </span>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase whitespace-nowrap">
              {profile.shortName}
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex lg:gap-2"
          >
            {navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-2 py-1 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:px-2.5 ${
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2 bottom-0 left-2 h-0.5 rounded-full bg-accent lg:right-2.5 lg:left-2.5"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Theme Toggle, Coral Let's talk CTA, Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            <a
              href={`mailto:${profile.email}`}
              className="hidden items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-foreground shadow-xs transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background md:inline-flex"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (< 768px) */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mt-2 rounded-2xl border border-border bg-surface p-3 shadow-lg shadow-[#192e50]/10 dark:shadow-black/40 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      isActive
                        ? "bg-accent-soft text-foreground"
                        : "text-muted hover:bg-surface-subtle hover:text-foreground"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}

              <div className="mt-2 border-t border-border pt-2">
                <a
                  href={`mailto:${profile.email}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <span>Let&apos;s talk</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}
