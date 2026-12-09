"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();
  const { skillsSection } = siteContent;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 py-7 sm:py-9 lg:py-12"
    >
      <Container>
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-accent-text uppercase">
              {skillsSection.eyebrow}
            </p>
            <h2
              id="skills-heading"
              className="font-display mt-2 text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-foreground uppercase leading-[1.02]"
            >
              {skillsSection.heading}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {skillsSection.subtitle}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {skillsSection.groups.map((group, index) => (
            <motion.div
              key={group.category}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.05,
                ease: "easeOut",
              }}
              className="rounded-2xl border border-border bg-surface p-6 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-sm"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-accent-text">
                  {group.number}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
