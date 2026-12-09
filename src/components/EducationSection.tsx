"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";

export function EducationSection() {
  const shouldReduceMotion = useReducedMotion();
  const { profile, educationSection } = siteContent;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 py-7 sm:py-9 lg:py-12"
    >
      <Container>
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-accent-text uppercase">
              {educationSection.eyebrow}
            </p>
            <h2
              id="education-heading"
              className="font-display mt-2 text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-foreground uppercase leading-[1.02]"
            >
              {educationSection.heading}
            </h2>
          </div>
          <p className="font-mono text-xs text-muted sm:text-sm">
            {educationSection.periodLabel}
          </p>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mt-7 divide-y divide-border border-t border-b border-border"
        >
          {/* Education Row */}
          <div className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:items-start md:gap-8">
            <div className="md:col-span-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-muted uppercase">
                <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
                {profile.education.period}
              </span>
            </div>

            <div className="md:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {profile.education.degree}
                </h3>
                <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-0.5 font-mono text-xs font-semibold text-accent-text">
                  {profile.education.sgpa}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted">
                {profile.education.institution}
              </p>
            </div>
          </div>

          {/* Achievement Rows */}
          {educationSection.achievements.map((achievement) => (
            <div
              key={achievement.label}
              className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-muted uppercase">
                  <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                  {achievement.label}
                </span>
              </div>

              <div className="md:col-span-8">
                <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                  {achievement.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {achievement.subtitle}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
