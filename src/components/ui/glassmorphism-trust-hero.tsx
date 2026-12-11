"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Box,
  Code2,
  Cpu,
  Database,
  FolderGit2,
  Layers,
  Mail,
  Network,
  Server,
  Target,
} from "lucide-react";
import { siteContent } from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { Dock, DockIcon, DockItem } from "@/components/ui/dock";

const STACK_LOGOS = [
  { name: "Python", icon: Code2 },
  { name: "FastAPI", icon: Server },
  { name: "LangGraph", icon: Network },
  { name: "PyTorch", icon: Cpu },
  { name: "Qdrant", icon: Database },
  { name: "PostgreSQL", icon: Layers },
  { name: "Docker", icon: Box },
];

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex cursor-default flex-col items-center justify-center transition-transform duration-150 hover:-translate-y-0.5">
      <span className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
        {value}
      </span>
      <span className="text-[10px] font-medium tracking-wider text-muted uppercase">
        {label}
      </span>
    </div>
  );
}

export default function GlassmorphismTrustHero() {
  const shouldReduceMotion = useReducedMotion();
  const { profile, hero } = siteContent;

  const getMotionProps = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.45,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0.92, scale: 0.988 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.72,
        delay: 1.48,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative overflow-hidden rounded-2xl sm:rounded-3xl"
    >
      {/* Subtle Static Ambient Glows Behind Glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full blur-[72px]"
        style={{ background: "var(--hero-glow-coral)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-24 h-72 w-72 rounded-full blur-[84px]"
        style={{ background: "var(--hero-glow-navy)" }}
      />

      <div className="hero-glass-panel relative rounded-2xl p-6 sm:rounded-3xl sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-9">
          {/* Left Column: Main Introduction */}
          <motion.div {...getMotionProps(1.62)} className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-muted uppercase backdrop-blur-sm">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{hero.eyebrow}</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.75rem,5.4vw,4.25rem)] font-extrabold tracking-tight text-foreground uppercase leading-[0.95]"
            >
              {profile.name}
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block text-accent"
              >
                .
              </span>
            </h1>

            <p className="mt-2.5 text-base font-medium text-foreground/85 sm:text-lg">
              Software Engineer{" "}
              <span className="text-accent" aria-hidden="true">
                |
              </span>{" "}
              Machine Learning &amp; Backend
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
              {profile.intro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={`mailto:${profile.email}`}
                data-magnetic
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-accent-foreground shadow-xs transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-sm"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                data-magnetic
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById("projects");
                  if (target) {
                    target.scrollIntoView({
                      behavior: shouldReduceMotion ? "auto" : "smooth",
                      block: "start",
                    });
                    window.history.replaceState(null, "", "#projects");
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/50 px-5 py-2.5 text-xs font-semibold text-foreground transition-colors duration-150 hover:border-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-sm"
              >
                <span>View Projects</span>
                <ArrowDown
                  className="h-4 w-4 text-accent"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Social & Quick-Action Dock (Icon + Text) */}
            <div className="mt-6 border-t border-border pt-5">
              <Dock
                maxScale={1.08}
                distance={100}
                ariaLabel="Social and quick action dock"
                className="rounded-2xl bg-surface/85 backdrop-blur-sm sm:rounded-full"
              >
                <DockItem className="border border-border bg-surface-subtle/90 text-foreground transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-text">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <DockIcon>
                      <GitHubIcon className="h-full w-full" />
                    </DockIcon>
                    <span>GitHub</span>
                  </a>
                </DockItem>

                <DockItem className="border border-border bg-surface-subtle/90 text-foreground transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-text">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <DockIcon>
                      <LinkedInIcon className="h-full w-full" />
                    </DockIcon>
                    <span>LinkedIn</span>
                  </a>
                </DockItem>

                <DockItem className="border border-border bg-surface-subtle/90 text-foreground transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-text">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <DockIcon>
                      <Mail className="h-full w-full" aria-hidden="true" />
                    </DockIcon>
                    <span>Email</span>
                  </a>
                </DockItem>

                <DockItem className="border border-border bg-surface-subtle/90 text-foreground transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-text">
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById("projects");
                      if (el) {
                        el.scrollIntoView({ behavior: "smooth", block: "start" });
                        window.history.replaceState(null, "", "#projects");
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <DockIcon>
                      <FolderGit2 className="h-full w-full" aria-hidden="true" />
                    </DockIcon>
                    <span>Projects</span>
                  </a>
                </DockItem>
              </Dock>
            </div>
          </motion.div>

          {/* Right Column: Glassmorphism Metrics Card + Core Stack Marquee */}
          <motion.div
            {...getMotionProps(1.72)}
            className="space-y-4 lg:col-span-5"
          >
            {/* Card 1: Engineering Snapshot & Verified Metrics */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/80 p-5 shadow-xs backdrop-blur-md transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-sm sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full blur-2xl"
                style={{ background: "var(--hero-glow-coral)" }}
              />

              <div className="relative z-10">
                <div className="mb-5 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-display text-2xl font-bold tracking-tight text-foreground leading-none sm:text-3xl">
                      8.82 SGPA
                    </div>
                    <div className="mt-1 text-xs text-muted">
                      {profile.education.institution}
                    </div>
                  </div>
                </div>

                {/* Verified Benchmark Progress Bar */}
                <div className="mb-5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted">
                      Schema-Align SLM · Valid JSON
                    </span>
                    <span className="font-mono font-semibold text-foreground">
                      99.6%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                    <div className="h-full w-[99.6%] rounded-full bg-accent" />
                  </div>
                </div>

                <div className="mb-4 h-px w-full bg-border" />

                {/* Mini 3-Stat Grid */}
                <div className="grid grid-cols-3 items-center gap-2 text-center">
                  <StatItem value="160+" label="LeetCode" />
                  <StatItem value="156" label="Tests Pass" />
                  <StatItem value="0.9722" label="RAGAS" />
                </div>

                {/* Tag Pills */}
                <div className="mt-5 flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle/90 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-foreground uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>B.TECH CSE {profile.education.period}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-accent-text uppercase">
                    <Award className="h-3 w-3" aria-hidden="true" />
                    <span>SIH QUALIFIER</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Core Engineering Stack Marquee */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/80 py-4 shadow-xs backdrop-blur-md">
              <p className="mb-3 px-5 font-mono text-[10px] font-semibold tracking-[0.14em] text-accent-text uppercase">
                CORE ENGINEERING STACK
              </p>

              <div
                className="relative flex overflow-hidden"
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
                }}
              >
                <div className="animate-hero-marquee flex w-max gap-8 whitespace-nowrap px-4 hover:[animation-play-state:paused]">
                  {[...STACK_LOGOS, ...STACK_LOGOS].map((item, idx) => (
                    <div
                      key={`${item.name}-${idx}`}
                      className="flex cursor-default items-center gap-2 text-muted transition-colors duration-150 hover:text-foreground"
                    >
                      <item.icon
                        className="h-4 w-4 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold tracking-tight sm:text-sm">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
