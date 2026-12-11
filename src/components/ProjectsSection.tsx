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
      className="scroll-mt-20 py-7 sm:py-9 lg:py-12"
    >
      <Container>
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-accent-text uppercase">
              {projectsSection.eyebrow}
            </p>
            <h2
              id="projects-heading"
              className="font-display mt-2 text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-foreground uppercase leading-[1.02]"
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
          className="mt-6 flex flex-wrap items-center gap-2"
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
                data-magnetic
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  isActive
                    ? "border-navy-surface bg-navy-surface text-navy-foreground shadow-xs"
                    : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`font-mono text-[11px] ${
                    isActive ? "text-contrast-accent-text" : "text-muted"
                  }`}
                >
                  0{count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Two-Column Cream Project Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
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
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 text-foreground shadow-xs transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-accent-border hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-accent-text uppercase">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs font-semibold text-accent-text">
                    {project.number}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-[1.65rem] font-bold tracking-tight text-foreground leading-tight">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-muted sm:text-sm">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                {/* Verified Resume Metrics */}
                <ul className="mt-3.5 space-y-1">
                  {project.metrics.map((metric) => (
                    <li
                      key={metric}
                      className="flex items-start gap-2 text-xs font-medium text-foreground"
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
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-foreground transition-colors hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-accent transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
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
