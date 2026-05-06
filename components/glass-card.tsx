import { ReactNode } from "react";
import { cn } from "./utils";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
};

export default function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface p-4 backdrop-blur-xl transition-colors hover:border-border-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
