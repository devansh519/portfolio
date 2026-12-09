"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Cpu, Database, Network, Server } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";

function getApproachIcon(index: number) {
  switch (index) {
    case 0:
      return <Cpu className="h-4 w-4" aria-hidden="true" />;
    case 1:
      return <Database className="h-4 w-4" aria-hidden="true" />;
    case 2:
      return <Network className="h-4 w-4" aria-hidden="true" />;
    default:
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
      className="scroll-mt-20 py-7 sm:py-9 lg:py-12"
    >
      <Container>
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-accent-text uppercase">
              {approach.eyebrow}
            </p>
            <h2
              id="approach-heading"
              className="font-display mt-2 text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-foreground uppercase leading-[1.02]"
            >
              {approach.heading}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {approach.subtitle}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {approach.items.map((item, index) => (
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
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-xs transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
                    {getApproachIcon(index)}
                  </div>
                  <span className="font-mono text-[11px] font-medium text-muted">
                    {item.number}
                  </span>
                </div>

                <p className="mt-5 font-mono text-[10px] font-semibold tracking-[0.12em] text-accent-text uppercase">
                  {item.category}
                </p>

                <h3 className="font-display mt-1 text-[1.4rem] font-bold tracking-tight text-foreground leading-tight">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-3.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-xs text-muted sm:text-sm">
          <div className="inline-flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{approach.footerNote}</span>
          </div>

          <Link
            href="#projects"
            className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent-text"
          >
            <span>See the work</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
