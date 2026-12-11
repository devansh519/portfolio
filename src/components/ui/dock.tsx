"use client";

import {
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type SpringOptions,
} from "framer-motion";
import { createContext, useContext, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const DEFAULT_DISTANCE = 110;
const DEFAULT_MAX_SCALE = 1.1;

type DockProps = {
  children: ReactNode;
  className?: string;
  distance?: number;
  maxScale?: number;
  spring?: SpringOptions;
  ariaLabel?: string;
};

type DockItemProps = {
  className?: string;
  children: ReactNode;
};

type DockIconProps = {
  className?: string;
  children: ReactNode;
};

type DockContextType = {
  mouseX: MotionValue<number>;
  spring: SpringOptions;
  maxScale: number;
  distance: number;
  reducedMotion: boolean;
};

const DockContext = createContext<DockContextType | undefined>(undefined);

function useDock() {
  const context = useContext(DockContext);
  if (!context) {
    throw new Error("useDock must be used within a Dock");
  }
  return context;
}

export function Dock({
  children,
  className,
  spring = { mass: 0.12, stiffness: 240, damping: 18 },
  maxScale = DEFAULT_MAX_SCALE,
  distance = DEFAULT_DISTANCE,
  ariaLabel = "Quick navigation dock",
}: DockProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onMouseMove={(event) => {
        mouseX.set(event.clientX);
      }}
      onMouseLeave={() => {
        mouseX.set(Infinity);
      }}
      className={cn(
        "flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-border bg-surface/80 p-1.5",
        className
      )}
      role="toolbar"
      aria-label={ariaLabel}
    >
      <DockContext.Provider
        value={{
          mouseX,
          spring,
          maxScale,
          distance,
          reducedMotion: shouldReduceMotion,
        }}
      >
        {children}
      </DockContext.Provider>
    </div>
  );
}

export function DockItem({ children, className }: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { distance, maxScale, mouseX, spring, reducedMotion } = useDock();

  const mouseDistance = useTransform(mouseX, (val) => {
    const domRect = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - domRect.x - domRect.width / 2;
  });

  const targetScale = reducedMotion ? 1 : maxScale;
  const scaleTransform = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [1, targetScale, 1]
  );
  const yTransform = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [0, reducedMotion ? 0 : -2, 0]
  );

  const scale = useSpring(scaleTransform, spring);
  const y = useSpring(yTransform, spring);

  return (
    <motion.div
      ref={ref}
      style={{ scale, y }}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function DockIcon({ children, className }: DockIconProps) {
  return (
    <span
      className={cn(
        "pointer-events-none inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center",
        className
      )}
    >
      {children}
    </span>
  );
}
