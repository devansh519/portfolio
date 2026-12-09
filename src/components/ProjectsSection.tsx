"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { siteContent, type ProjectFilter } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { GitHubIcon } from "@/components/Icons";

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All work");
  const { projectsSection, projects } = siteContent;

  const filteredProjects =
    activeFilter === "All work"
      ? projects
      : projects.filter((project) => project.filterGroups.includes(activeFilter));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
              {projectsSection.eyebrow}
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.6rem]"
            >
              {projectsSection.heading}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {projectsSection.subtitle}
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {projectsSection.filters.map((filter) => {
            const isActive = activeFilter === filter;
            const count =
              filter === "All work"
                ? projects.length
                : projects.filter((p) => p.filterGroups.includes(filter)).length;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  isActive
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`font-mono text-[11px] ${
                    isActive ? "opacity-75" : "text-muted"
                  }`}
                >
                  0{count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Two-Column Project Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.05,
                ease: "easeOut",
              }}
              className="group flex flex-col justify-between rounded-3xl border border-border bg-surface p-7 shadow-xs transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-md sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent uppercase">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {project.number}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {project.summary}
                </p>

                {/* Verified Resume Metrics */}
                <ul className="mt-4 space-y-1.5">
                  {project.metrics.map((metric) => (
                    <li
                      key={metric}
                      className="flex items-start gap-2 text-xs font-medium text-foreground sm:text-[13px]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface-subtle px-3 py-1 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
