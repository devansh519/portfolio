"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  ArrowUpRight,
  Compass,
  Cpu,
  FolderGit2,
  GraduationCap,
  Mail,
  Menu,
  User,
  X,
} from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Dock, DockIcon, DockItem } from "@/components/ui/dock";

function getNavIcon(id: string) {
  switch (id) {
    case "about":
      return <User className="h-full w-full" aria-hidden="true" />;
    case "projects":
      return <FolderGit2 className="h-full w-full" aria-hidden="true" />;
    case "approach":
      return <Compass className="h-full w-full" aria-hidden="true" />;
    case "skills":
      return <Cpu className="h-full w-full" aria-hidden="true" />;
    case "education":
      return <GraduationCap className="h-full w-full" aria-hidden="true" />;
    default:
      return <Mail className="h-full w-full" aria-hidden="true" />;
  }
}

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const manualScrollUntilRef = useRef<number>(0);

  const { profile, navigation } = siteContent;

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 10);

      if (Date.now() < manualScrollUntilRef.current) return;

      if (scrollY < 48) {
        setActiveSection("about");
        return;
      }

      const reachedBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24;

      if (reachedBottom && document.getElementById("contact")) {
        setActiveSection("contact");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualScrollUntilRef.current) return;

        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    for (const item of navigation) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [navigation]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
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

  function handleNavClick(
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) {
    event.preventDefault();
    manualScrollUntilRef.current = Date.now() + 750;
    setActiveSection(sectionId);
    setMobileMenuOpen(false);

    const target = document.getElementById(sectionId);
    if (target) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  }

  return (
    <header className="sticky top-3 z-40 sm:top-4">
      <Container>
        <div
          className={`flex items-center justify-between gap-2 rounded-full border border-border bg-surface/95 px-3.5 py-1.5 backdrop-blur-sm transition-shadow duration-200 sm:px-5 ${
            isScrolled
              ? "shadow-md shadow-[#192e50]/8 dark:shadow-black/35"
              : "shadow-xs shadow-[#192e50]/4 dark:shadow-none"
          }`}
        >
          {/* Left: Text Monogram + Brand */}
          <a
            href="#about"
            data-magnetic
            onClick={(e) => handleNavClick(e, "about")}
            className="inline-flex shrink-0 items-center gap-2 rounded-full px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="font-display text-xl font-extrabold tracking-tight text-foreground leading-none">
              D<span className="text-accent">.</span>
            </span>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase whitespace-nowrap">
              {profile.shortName}
            </span>
          </a>

          {/* Center: Desktop Navigation Dock (Icon + Text) */}
          <nav aria-label="Primary navigation" className="hidden lg:block">
            <Dock
              maxScale={1.08}
              distance={95}
              ariaLabel="Primary section dock"
              className="border-0 bg-transparent p-0"
            >
              {navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <DockItem
                    key={item.id}
                    className={`transition-colors duration-150 ${
                      isActive
                        ? "border border-accent-border bg-accent-soft text-accent-text"
                        : "text-muted hover:bg-surface-subtle hover:text-foreground"
                    }`}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <DockIcon>{getNavIcon(item.id)}</DockIcon>
                      <span>{item.label}</span>
                    </a>
                  </DockItem>
                );
              })}
            </Dock>
          </nav>

          {/* Right: Theme Toggle, Coral Let's talk CTA, Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            <a
              href={`mailto:${profile.email}`}
              data-magnetic
              className="hidden items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-foreground shadow-xs transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:inline-flex"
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Dropdown Menu (< 1024px) */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mt-2 rounded-2xl border border-border bg-surface p-3 shadow-lg shadow-[#192e50]/10 dark:shadow-black/40 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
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
                  </a>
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
