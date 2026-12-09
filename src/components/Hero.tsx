"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  FolderGit2,
  Mail,
  MapPin,
} from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { profile, hero, projects } = siteContent;

  const getMotionProps = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay, ease: "easeOut" as const },
        };

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="scroll-mt-24 py-12 sm:py-16 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro, Headline, CTAs, Social Links */}
          <motion.div
            {...getMotionProps(0)}
            className="lg:col-span-7 lg:pt-2"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 font-mono text-xs font-medium text-accent">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              {hero.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
            >
              {hero.headline}
            </h1>

            {/* Teal accent detail after headline */}
            <div className="mt-4 flex items-center gap-3">
              <span
                className="h-0.5 w-10 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                {hero.accentDetail}
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <ButtonLink
                href={`mailto:${profile.email}`}
                variant="primary"
                size="md"
                className="rounded-full"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href="#projects"
                variant="secondary"
                size="md"
                className="rounded-full"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            {/* Compact Circular Social & Quick Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Devansh Mishra on GitHub"
                title="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-150 hover:border-accent-border hover:bg-accent-soft hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Devansh Mishra on LinkedIn"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-150 hover:border-accent-border hover:bg-accent-soft hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                title="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-150 hover:border-accent-border hover:bg-accent-soft hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="#projects"
                aria-label="Jump to Projects"
                title="Projects"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-150 hover:border-accent-border hover:bg-accent-soft hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Two Text-Based Bento Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {/* Card 1: Identity Card */}
            <motion.div {...getMotionProps(0.08)}>
              <Card interactive padding="md">
                <div className="border-b border-border pb-4">
                  <h2 className="text-base font-semibold text-foreground">
                    {profile.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {profile.headline}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profile.location}</span>
                  </p>
                </div>

                {/* Vertical Text Flow Diagram */}
                <div
                  aria-label="System building flow from idea to working product"
                  className="mt-4 flex flex-col items-center gap-1.5"
                >
                  {hero.flowSteps.map((step, index) => {
                    const isTerminal =
                      index === 0 || index === hero.flowSteps.length - 1;
                    return (
                      <div
                        key={step}
                        className="flex w-full flex-col items-center gap-1.5"
                      >
                        <div
                          className={`w-full rounded-lg border px-3 py-1.5 text-center font-mono text-[11px] font-medium tracking-wider ${
                            isTerminal
                              ? "border-accent-border bg-accent-soft text-accent"
                              : "border-border bg-surface-subtle text-foreground"
                          }`}
                        >
                          {step}
                        </div>
                        {index < hero.flowSteps.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs leading-none text-accent"
                          >
                            ↓
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>

            {/* Card 2: What I'm building Card */}
            <motion.div
              id="projects"
              className="scroll-mt-24"
              {...getMotionProps(0.16)}
            >
              <Card interactive padding="md">
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-border pb-3">
                  <h2 className="text-sm font-semibold tracking-tight text-foreground">
                    {hero.buildingCardTitle}
                  </h2>
                  <span className="font-mono text-[11px] text-accent">
                    0{projects.length}
                  </span>
                </div>

                <ul className="divide-y divide-border">
                  {projects.map((project) => (
                    <li key={project.id} className="py-2.5 first:pt-0 last:pb-0">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-3 rounded-md py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                            {project.title}
                          </p>
                          <p className="text-xs text-muted">
                            {project.heroSummary}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
