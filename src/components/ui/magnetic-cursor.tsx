"use client";

import React, {
  useRef,
  useEffect,
  useSyncExternalStore,
  type FC,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { vec2, type Vector2 } from "vecteur";

interface MagneticCursorProps {
  children: ReactNode;
  magneticFactor?: number;
  lerpAmount?: number;
  hoverPadding?: number;
  hoverAttribute?: string;
  cursorSize?: number;
  cursorColor?: string;
  hoverFillColor?: string;
  hoverBorderColor?: string;
  blendMode?: "difference" | "exclusion" | "normal" | "screen" | "overlay";
  cursorClassName?: string;
  shape?: "circle" | "square" | "rounded-square";
  disableOnTouch?: boolean;
  speedMultiplier?: number;
  maxScaleX?: number;
  maxScaleY?: number;
}

interface CursorState {
  el: HTMLDivElement | null;
  pos: {
    current: Vector2;
    target: Vector2;
    previous: Vector2;
  };
  hover: { isHovered: boolean };
  isDetaching: boolean;
}

const subscribeNoop = () => () => {};
const getIsTouchSnapshot = () =>
  "ontouchstart" in window || navigator.maxTouchPoints > 0;
const getIsTouchServerSnapshot = () => true;

export const MagneticCursor: FC<MagneticCursorProps> = ({
  children,
  lerpAmount = 0.16,
  magneticFactor = 0.16,
  hoverPadding = 4,
  hoverAttribute = "data-magnetic",
  cursorSize = 12,
  cursorColor = "rgba(244, 119, 112, 0.9)",
  hoverFillColor = "rgba(244, 119, 112, 0.1)",
  hoverBorderColor = "rgba(244, 119, 112, 0.7)",
  blendMode = "normal",
  cursorClassName = "",
  shape = "circle",
  disableOnTouch = true,
  speedMultiplier = 0.015,
  maxScaleX = 0.45,
  maxScaleY = 0.2,
}) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorStateRef = useRef<CursorState | null>(null);
  const isTouchDevice = useSyncExternalStore(
    subscribeNoop,
    getIsTouchSnapshot,
    getIsTouchServerSnapshot
  );

  const configRef = useRef({
    magneticFactor,
    speedMultiplier,
    maxScaleX,
    maxScaleY,
    cursorSize,
    lerpAmount,
    hoverPadding,
  });

  useEffect(() => {
    configRef.current = {
      magneticFactor,
      speedMultiplier,
      maxScaleX,
      maxScaleY,
      cursorSize,
      lerpAmount,
      hoverPadding,
    };
  }, [
    magneticFactor,
    speedMultiplier,
    maxScaleX,
    maxScaleY,
    cursorSize,
    lerpAmount,
    hoverPadding,
  ]);

  useEffect(() => {
    if (disableOnTouch && isTouchDevice) return;
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    gsap.set(cursorEl, { xPercent: -50, yPercent: -50 });

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const detachDuration = prefersReducedMotion ? 0.08 : 0.25;

    if (!cursorStateRef.current) {
      cursorStateRef.current = {
        el: cursorEl,
        pos: {
          current: vec2(-100, -100),
          target: vec2(-100, -100),
          previous: vec2(-100, -100),
        },
        hover: { isHovered: false },
        isDetaching: false,
      };
    }

    const update = () => {
      const state = cursorStateRef.current;
      if (!state || state.hover.isHovered) return;

      const { speedMultiplier, maxScaleX, maxScaleY, lerpAmount } =
        configRef.current;
      const effectiveLerp = prefersReducedMotion ? 1 : lerpAmount;

      state.pos.current.lerp(state.pos.target, effectiveLerp);
      const delta = state.pos.current.clone().sub(state.pos.previous);
      state.pos.previous.copy(state.pos.current);

      if (state.isDetaching) {
        gsap.set(state.el, {
          x: state.pos.current.x,
          y: state.pos.current.y,
          scaleX: 1,
          scaleY: 1,
          rotate: 0,
          overwrite: "auto",
        });
      } else {
        const speed =
          Math.sqrt(delta.x * delta.x + delta.y * delta.y) * speedMultiplier;
        gsap.set(state.el, {
          x: state.pos.current.x,
          y: state.pos.current.y,
          rotate: Math.atan2(delta.y, delta.x) * (180 / Math.PI),
          scaleX: 1 + Math.min(speed, maxScaleX),
          scaleY: 1 - Math.min(speed, maxScaleY),
          overwrite: "auto",
        });
      }
    };

    const initializePosition = (event: PointerEvent) => {
      const state = cursorStateRef.current;
      if (!state) return;
      const x = event.clientX;
      const y = event.clientY;
      state.pos.current.x = x;
      state.pos.current.y = y;
      state.pos.target.x = x;
      state.pos.target.y = y;
      state.pos.previous.x = x;
      state.pos.previous.y = y;
      gsap.set(cursorEl, { x, y, opacity: 1 });
    };

    const onPointerMove = (event: PointerEvent) => {
      const state = cursorStateRef.current;
      if (!state) return;
      state.pos.target.x = event.clientX;
      state.pos.target.y = event.clientY;
    };

    const handleMouseLeave = () =>
      gsap.to(cursorEl, { opacity: 0, duration: 0.2 });
    const handleMouseEnter = () =>
      gsap.to(cursorEl, { opacity: 1, duration: 0.2 });

    gsap.ticker.add(update);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointermove", initializePosition, {
      once: true,
      passive: true,
    });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const boundCleanups = new Map<HTMLElement, () => void>();

    const bindMagneticElement = (el: HTMLElement) => {
      if (boundCleanups.has(el)) return;

      const xTo = gsap.quickTo(el, "x", {
        duration: 0.35,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(el, "y", {
        duration: 0.35,
        ease: "power3.out",
      });

      const handlePointerEnter = () => {
        const state = cursorStateRef.current;
        if (!state) return;
        const { magneticFactor, hoverPadding } = configRef.current;

        state.hover.isHovered = true;
        state.isDetaching = false;

        const bounds = el.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(el);
        const dynamicPadding = hoverPadding * (1 + magneticFactor);
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;
        const targetWidth = bounds.width + dynamicPadding * 2;
        const targetHeight = bounds.height + dynamicPadding * 2;
        const parsedRadius = parseFloat(computedStyle.borderRadius);
        const targetRadius = Number.isFinite(parsedRadius)
          ? Math.min(
              parsedRadius > 0 ? parsedRadius + dynamicPadding * 0.5 : 0,
              Math.min(targetWidth, targetHeight) / 2
            )
          : 0;

        gsap.killTweensOf(cursorEl);
        gsap.to(cursorEl, {
          x: centerX,
          y: centerY,
          width: targetWidth,
          height: targetHeight,
          borderRadius: `${targetRadius}px`,
          backgroundColor: hoverFillColor,
          borderColor: hoverBorderColor,
          borderWidth: 1.5,
          scaleX: 1,
          scaleY: 1,
          rotate: 0,
          duration: 0.24,
          ease: "power3.out",
          overwrite: true,
        });
      };

      const handlePointerLeave = () => {
        xTo(0);
        yTo(0);

        const state = cursorStateRef.current;
        if (!state) return;
        const currentX = gsap.getProperty(cursorEl, "x") as number;
        const currentY = gsap.getProperty(cursorEl, "y") as number;

        state.pos.current.x = currentX;
        state.pos.current.y = currentY;
        state.pos.previous.x = currentX;
        state.pos.previous.y = currentY;

        state.hover.isHovered = false;
        state.isDetaching = true;

        const { cursorSize } = configRef.current;
        const restRadius =
          shape === "circle" ? cursorSize / 2 : shape === "square" ? 0 : 8;

        gsap.killTweensOf(cursorEl);
        gsap.to(cursorEl, {
          width: cursorSize,
          height: cursorSize,
          borderRadius: `${restRadius}px`,
          backgroundColor: cursorColor,
          borderColor: "transparent",
          borderWidth: 0,
          scaleX: 1,
          scaleY: 1,
          duration: detachDuration,
          ease: "power3.out",
          overwrite: true,
          onComplete: () => {
            state.isDetaching = false;
          },
        });
      };

      let rafId: number | null = null;
      const handlePointerMove = (event: PointerEvent) => {
        if (rafId || prefersReducedMotion) return;
        rafId = requestAnimationFrame(() => {
          const { clientX, clientY } = event;
          const { height, width, left, top } = el.getBoundingClientRect();
          const { magneticFactor } = configRef.current;
          xTo((clientX - (left + width / 2)) * magneticFactor);
          yTo((clientY - (top + height / 2)) * magneticFactor);
          rafId = null;
        });
      };

      el.addEventListener("pointerenter", handlePointerEnter);
      el.addEventListener("pointerleave", handlePointerLeave);
      el.addEventListener("pointermove", handlePointerMove, { passive: true });

      boundCleanups.set(el, () => {
        if (rafId) cancelAnimationFrame(rafId);
        xTo(0);
        yTo(0);
        el.removeEventListener("pointerenter", handlePointerEnter);
        el.removeEventListener("pointerleave", handlePointerLeave);
        el.removeEventListener("pointermove", handlePointerMove);
      });
    };

    const syncMagneticElements = () => {
      const currentElements = new Set(
        gsap.utils.toArray<HTMLElement>(`[${hoverAttribute}]`)
      );

      for (const [el, cleanup] of boundCleanups.entries()) {
        if (!currentElements.has(el)) {
          cleanup();
          boundCleanups.delete(el);
        }
      }

      for (const el of currentElements) {
        bindMagneticElement(el);
      }
    };

    syncMagneticElements();

    const observer = new MutationObserver(() => {
      syncMagneticElements();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      gsap.ticker.remove(update);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointermove", initializePosition);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      for (const cleanup of boundCleanups.values()) {
        cleanup();
      }
      boundCleanups.clear();
    };
  }, [
    disableOnTouch,
    isTouchDevice,
    hoverPadding,
    hoverAttribute,
    cursorColor,
    hoverFillColor,
    hoverBorderColor,
    shape,
  ]);

  if (disableOnTouch && isTouchDevice) return <>{children}</>;

  const styles: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 9999,
    opacity: 0,
    pointerEvents: "none",
    willChange: "transform, width, height, border-radius",
    backgroundColor: cursorColor,
    borderStyle: "solid",
    borderColor: "transparent",
    borderWidth: 0,
    mixBlendMode: blendMode as React.CSSProperties["mixBlendMode"],
    width: cursorSize,
    height: cursorSize,
    borderRadius:
      shape === "circle" ? `${cursorSize / 2}px` : shape === "square" ? "0px" : "8px",
  };

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`magnetic-cursor ${cursorClassName}`}
        style={styles}
      />
      {children}
    </>
  );
};
