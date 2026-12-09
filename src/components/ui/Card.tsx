import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  padding?: "sm" | "md" | "lg";
}

const paddingClasses = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  className = "",
  interactive = false,
  padding = "md",
}: CardProps) {
  const interactiveClasses = interactive
    ? "transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"
    : "";

  return (
    <div
      className={`rounded-xl border border-border bg-surface ${paddingClasses[padding]} ${interactiveClasses} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
