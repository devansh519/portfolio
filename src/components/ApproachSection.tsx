"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Cpu, Database, Network, Server } from "lucide-react";
import { siteContent, type ApproachItem } from "@/data/content";
import { Container } from "@/components/ui/Container";

const toneStyles: Record<
  ApproachItem["tone"],
  { badge: string; label: string }
> = {
  teal: {
    badge:
      "bg-teal-50 text-teal-700 border-teal-200/70 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60",
    label: "text-teal-700 dark:text-teal-300",
  },
  indigo: {
    badge:
      "bg-indigo-50 text-indigo-700 border-indigo-200/70 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60",
    label: "text-indigo-700 dark:text-indigo-300",
  },
  amber: {
    badge:
      "bg-amber-50 text-amber-700 border-amber-200/70 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
    label: "text-amber-700 dark:text-amber-300",
  },
  emerald: {
    badge:
      "bg-emerald-50 text-emerald-700 border-emerald-200/70 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60",
    label: "text-emerald-700 dark:text-emerald-300",
  },
};

function getApproachIcon(tone: ApproachItem["tone"]) {
  switch (tone) {
    case "teal":
      return <Cpu className="h-4 w-4" aria-hidden="true" />;
    case "indigo":
      return <Database className="h-4 w-4" aria-hidden="true" />;
    case "amber":
      return <Network className="h-4 w-4" aria-hidden="true" />;
    case "emerald":
      return <Server className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ApproachSection() {
  const shouldReduceMotion = useReducedMotion();
  const { approach } = siteContent;

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
              {approach.eyebrow}
            </p>
            <h2
              id="approach-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.6rem]"
            >
              {approach.heading}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {approach.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {approach.items.map((item, index) => {
            const styles = toneStyles[item.tone];
            return (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: "easeOut",
                }}
                className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-6 shadow-xs transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${styles.badge}`}
                    >
                      {getApproachIcon(item.tone)}
                    </div>
                    <span className="font-mono text-[11px] text-muted">
                      {item.number}
                    </span>
                  </div>

                  <p
                    className={`mt-6 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase ${styles.label}`}
                  >
                    {item.category}
                  </p>

                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:text-sm">
          <div className="inline-flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{approach.footerNote}</span>
          </div>

          <Link
            href="#projects"
            className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
          >
            <span>See the work</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
