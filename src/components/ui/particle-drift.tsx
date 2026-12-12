"use client";

import { useEffect, useRef, type CSSProperties } from "react";

export type ParticleDriftProps = {
  mode?: "light" | "dark" | "auto";
  density?: number;
  opacity?: number;
  className?: string;
  style?: CSSProperties;
};

interface ParticleNode {
  x: number;
  y: number;
  char: string;
}

interface DriftBeam {
  x: number;
  y: number;
  length: number;
  opacity: number;
  isCoral: boolean;
}

const CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ+-*/=<>{}[]".split("");

function getActiveTheme(mode: ParticleDriftProps["mode"]): "light" | "dark" {
  if (mode === "light" || mode === "dark") return mode;
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export default function ParticleDrift({
  mode = "auto",
  density = 1,
  opacity = 1,
  className = "",
  style,
}: ParticleDriftProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let nodes: ParticleNode[] = [];
    let beams: DriftBeam[] = [];
    let pendingDrawId: number | null = null;
    let activeTheme = getActiveTheme(mode);

    const mouse = { x: -1000, y: -1000 };

    const initParticles = () => {
      const isCompact = width < 768;
      const nodeCount = Math.max(
        18,
        Math.round((isCompact ? 28 : 52) * density)
      );
      const beamCount = Math.max(
        4,
        Math.round((isCompact ? 8 : 14) * density)
      );

      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        char: CHARS[Math.floor(Math.random() * CHARS.length)],
      }));

      beams = Array.from({ length: beamCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 100 + 60,
        opacity: Math.random() * 0.35 + 0.6,
        isCoral: idx % 2 === 0,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = activeTheme === "dark";
      const linkDistance = 128;
      const mouseRadius = 155;

      // Darker high-contrast Navy/Coral on Cream; deep muted slate/Coral on Deep Navy
      const baseGlyphColor = isDark
        ? "rgba(154, 174, 206, 0.46)"
        : "rgba(15, 29, 54, 0.68)";
      const linkRgb = isDark ? "154, 174, 206" : "15, 29, 54";
      const linkAlphaMax = isDark ? 0.24 : 0.34;
      const beamNavyRgb = isDark ? "120, 145, 185" : "15, 29, 54";
      const beamNavyScale = isDark ? 0.4 : 0.45;
      const beamCoralRgb = isDark ? "244, 119, 112" : "184, 66, 59";
      const beamCoralScale = isDark ? 0.56 : 0.58;
      const activeGlyphColor = isDark
        ? "rgba(244, 119, 112, 0.94)"
        : "rgba(184, 66, 59, 0.98)";
      const mouseLineRgb = isDark ? "244, 119, 112" : "184, 66, 59";
      const mouseLineAlpha = isDark ? 0.55 : 0.62;

      // 1. Static vertical gradient accents
      ctx.lineWidth = 1.6;
      for (const beam of beams) {
        const gradient = ctx.createLinearGradient(
          beam.x,
          beam.y,
          beam.x,
          beam.y + beam.length
        );
        const beamAlpha = beam.isCoral
          ? beam.opacity * beamCoralScale
          : beam.opacity * beamNavyScale;
        const beamRgb = beam.isCoral ? beamCoralRgb : beamNavyRgb;

        gradient.addColorStop(0, `rgba(${beamRgb}, ${beamAlpha})`);
        gradient.addColorStop(1, "transparent");

        ctx.strokeStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(beam.x, beam.y);
        ctx.lineTo(beam.x, beam.y + beam.length);
        ctx.stroke();
      }

      // 2. Proximity lines between static nodes
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistance * linkDistance) {
            const dist = Math.sqrt(distSq);
            ctx.strokeStyle = `rgba(${linkRgb}, ${
              linkAlphaMax * (1 - dist / linkDistance)
            })`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      // 3. Static monospace glyphs + optional pointer proximity links
      ctx.font = "600 12px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const node of nodes) {
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.hypot(dx, dy);
        const nearMouse = !prefersReducedMotion && dist < mouseRadius;

        if (nearMouse) {
          ctx.strokeStyle = `rgba(${mouseLineRgb}, ${
            mouseLineAlpha * (1 - dist / mouseRadius)
          })`;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.fillStyle = nearMouse ? activeGlyphColor : baseGlyphColor;
        ctx.fillText(node.char, node.x, node.y);
      }
    };

    const scheduleDraw = () => {
      if (pendingDrawId !== null) return;
      pendingDrawId = window.requestAnimationFrame(() => {
        pendingDrawId = null;
        drawFrame();
      });
    };

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
      drawFrame();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      scheduleDraw();
    };

    const handlePointerLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      scheduleDraw();
    };

    const themeObserver = new MutationObserver(() => {
      activeTheme = getActiveTheme(mode);
      drawFrame();
    });

    if (mode === "auto") {
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    resize();

    if (!prefersReducedMotion) {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      document.addEventListener("mouseleave", handlePointerLeave);
    }

    window.addEventListener("resize", resize);

    return () => {
      if (pendingDrawId !== null) window.cancelAnimationFrame(pendingDrawId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [density, mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        opacity,
        pointerEvents: "none",
        ...style,
      }}
    />
  );
}
