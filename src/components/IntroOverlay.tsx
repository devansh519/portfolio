"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "@/data/content";

const DISPLAY_NAME = siteContent.profile.name.toUpperCase();

export function IntroOverlay() {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<"revealing" | "exiting" | "done">(
    "revealing"
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setPhase("done");
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 1500);

    return () => {
      window.clearTimeout(exitTimer);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || phase === "done") {
    return null;
  }

  const words = DISPLAY_NAME.split(" ");

  return (
    <motion.div
      id="intro-overlay"
      aria-hidden="true"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={
        phase === "exiting"
          ? { clipPath: "inset(0% 0% 100% 0%)" }
          : { clipPath: "inset(0% 0% 0% 0%)" }
      }
      transition={{
        duration: 0.72,
        ease: [0.76, 0, 0.24, 1],
      }}
      onAnimationComplete={() => {
        if (phase === "exiting") {
          setPhase("done");
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#f4ebdd] px-6 select-none"
    >
      <motion.div
        animate={
          phase === "exiting"
            ? { opacity: 0, y: -18 }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.35, ease: "easeIn" }}
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center"
      >
        {words.map((word, wordIdx) => (
          <span key={word} className="inline-flex overflow-hidden py-1">
            {word.split("").map((char, charIdx) => {
              const globalIndex =
                words
                  .slice(0, wordIdx)
                  .reduce((acc, prev) => acc + prev.length, 0) + charIdx;

              return (
                <motion.span
                  key={`${word}-${charIdx}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.14 + globalIndex * 0.032,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display inline-block text-[clamp(2.5rem,8vw,5.25rem)] font-extrabold tracking-[0.04em] text-[#192e50] leading-none"
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
