import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

// ----------------------------------------------------------
// Badge variants
// ----------------------------------------------------------

type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "violet"
  | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    "bg-slate-700/60 text-slate-300 border border-slate-600/50",
  success:
    "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
  warning:
    "bg-amber-500/15 text-amber-400 border border-amber-500/25",
  danger:
    "bg-red-500/15 text-red-400 border border-red-500/25",
  info:
    "bg-blue-500/15 text-blue-400 border border-blue-500/25",
  violet:
    "bg-violet-500/15 text-violet-400 border border-violet-500/25",
  outline:
    "bg-transparent text-slate-300 border border-slate-600",
};

const sizeClasses = {
  sm: "text-[10px] px-1.5 py-0.5 rounded-md",
  md: "text-xs px-2 py-1 rounded-lg",
};

export function Badge({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-medium leading-none",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
