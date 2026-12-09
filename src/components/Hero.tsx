"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { profile, hero } = siteContent;

  const getMotionProps = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay, ease: "easeOut" as const },
        };

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="scroll-mt-24 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <Container>
        {/* Top Two-Column Bento Fold */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Main Introduction */}
          <motion.div {...getMotionProps(0)} className="lg:col-span-7">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-accent uppercase">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              {hero.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              {profile.name}
              <span
                aria-hidden="true"
                className="ml-1.5 inline-block h-2.5 w-2.5 rounded-[2px] bg-accent align-baseline"
              />
            </h1>

            <p className="mt-3 text-lg font-medium text-accent sm:text-xl">
              {profile.headline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
              {profile.intro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white shadow-xs transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <span>View Projects</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-border pt-6">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Core Focus Card */}
          <motion.div {...getMotionProps(0.1)} className="lg:col-span-5">
            <div className="rounded-3xl border border-border bg-surface p-7 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-sm sm:p-8">
              <p className="font-mono text-[11px] font-medium tracking-wider text-accent uppercase">
                CORE FOCUS
              </p>
              <p className="mt-3 text-base font-medium leading-relaxed text-foreground sm:text-lg">
                Applied ML, Agentic RAG, QLoRA Fine-Tuning &amp; FastAPI Systems
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["LangGraph", "FastAPI", "Qdrant", "PyTorch", "PostgreSQL"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-surface-subtle px-3 py-1 font-mono text-xs text-muted"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Statement Banner + 4-Column Factual Highlights Strip */}
        <motion.div {...getMotionProps(0.16)} className="mt-20 sm:mt-24">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-wider text-muted uppercase">
            <span>AI SYSTEMS. BUILT WITH PURPOSE.</span>
            <Link
              href="#approach"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              <span>A little about my approach</span>
              <ArrowDown className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-[28px] bg-banner p-8 text-banner-foreground shadow-sm sm:p-12 lg:p-14">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-white/80 uppercase">
              {hero.statementEyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-[-0.025em] leading-[1.12] sm:text-4xl lg:text-[2.75rem]">
              {hero.statementTitle}
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              {hero.statementBody}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-base font-semibold tracking-tight text-white/95 sm:text-lg">
              {hero.statementStack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6 border-b border-border pb-8 sm:grid-cols-4 sm:gap-8">
            {hero.highlights.map((item) => (
              <div
                key={item.label}
                className="border-l border-border pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4"
              >
                <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
