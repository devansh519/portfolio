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
      className="scroll-mt-20 pt-8 pb-7 sm:pt-10 sm:pb-9 lg:pt-12 lg:pb-12"
    >
      <Container>
        {/* Top Two-Column Fold */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Main Introduction */}
          <motion.div {...getMotionProps(0)} className="lg:col-span-7">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-muted uppercase">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              {hero.eyebrow}
            </p>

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

            {/* Coral Primary Contact CTA + Navy Outlined Secondary Project CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-accent-foreground shadow-xs transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-sm"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-transparent px-5 py-2.5 text-xs font-semibold text-foreground transition-colors duration-150 hover:border-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-sm"
              >
                <span>View Projects</span>
                <ArrowDown className="h-4 w-4 text-accent" aria-hidden="true" />
              </Link>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-border pt-5">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                <GitHubIcon className="h-4 w-4 transition-colors group-hover:text-accent" />
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-60 transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                <LinkedInIcon className="h-4 w-4 transition-colors group-hover:text-accent" />
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-60 transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Core Focus Card */}
          <motion.div {...getMotionProps(0.1)} className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-sm">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent-text uppercase">
                  CORE FOCUS
                </p>
              </div>
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-foreground sm:text-base">
                Applied ML, Agentic RAG, QLoRA Fine-Tuning &amp; FastAPI Systems
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["LangGraph", "FastAPI", "Qdrant", "PyTorch", "PostgreSQL"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-surface-subtle px-2.5 py-1 font-mono text-[11px] text-foreground"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Navy Statement Banner + 4-Column Factual Highlights Strip */}
        <motion.div {...getMotionProps(0.16)} className="mt-10 sm:mt-12">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-wider text-muted uppercase">
            <span>AI SYSTEMS. BUILT WITH PURPOSE.</span>
            <Link
              href="#approach"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              <span>A little about my approach</span>
              <ArrowDown className="h-3 w-3 text-accent" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-navy-border bg-navy-surface p-6 text-navy-foreground shadow-sm sm:p-8 lg:p-10">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-contrast-accent-text uppercase">
              {hero.statementEyebrow}
            </p>
            <h2 className="font-display mt-3 max-w-3xl text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold tracking-tight uppercase leading-[1.02]">
              {hero.statementTitle}
            </h2>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-navy-muted sm:text-[15px]">
              {hero.statementBody}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold tracking-tight text-navy-foreground sm:text-base">
              {hero.statementStack.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 border-b border-border pb-6 sm:grid-cols-4 sm:gap-6">
            {hero.highlights.map((item) => (
              <div
                key={item.label}
                className="border-l border-border pl-3.5 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-3.5"
              >
                <p className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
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
