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
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
              {skillsSection.eyebrow}
            </p>
            <h2
              id="skills-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.6rem]"
            >
              {skillsSection.heading}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {skillsSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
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
              className="rounded-3xl border border-border bg-surface p-6 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-sm sm:p-7"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {group.category}
                </h3>
                <span className="font-mono text-xs text-accent">
                  {group.number}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-surface-subtle px-3 py-1.5 text-xs font-medium text-foreground"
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
