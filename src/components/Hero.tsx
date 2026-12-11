"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import GlassmorphismTrustHero from "@/components/ui/glassmorphism-trust-hero";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { hero } = siteContent;

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="scroll-mt-20 pt-6 pb-7 sm:pt-8 sm:pb-9 lg:pt-10 lg:pb-12"
    >
      <Container>
        <GlassmorphismTrustHero />

        {/* Navy Statement Banner + 4-Column Factual Highlights Strip */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-10 sm:mt-12"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-wider text-muted uppercase">
            <span>AI SYSTEMS. BUILT WITH PURPOSE.</span>
            <a
              href="#approach"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              <span>A little about my approach</span>
              <ArrowDown className="h-3 w-3 text-accent" aria-hidden="true" />
            </a>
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
