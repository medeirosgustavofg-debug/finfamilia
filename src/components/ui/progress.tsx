import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

// ----------------------------------------------------------
// Progress — labeled progress bar component
// ----------------------------------------------------------

type ProgressVariant = "default" | "success" | "warning" | "danger" | "violet";

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;          // 0–100
  max?: number;
  label?: string;
  showPercent?: boolean;
  variant?: ProgressVariant;
  size?: "xs" | "sm" | "md";
  animated?: boolean;
}

const trackClasses: Record<ProgressVariant, string> = {
  default: "bg-slate-700/60",
  success: "bg-emerald-950/60",
  warning: "bg-amber-950/60",
  danger: "bg-red-950/60",
  violet: "bg-violet-950/60",
};

const fillClasses: Record<ProgressVariant, string> = {
  default: "bg-slate-400",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  violet: "bg-violet-500",
};

const heightClasses = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2.5",
};

export function Progress({
  value,
  max = 100,
  label,
  showPercent = false,
  variant = "default",
  size = "sm",
  animated = false,
  className,
  ...props
}: ProgressProps) {
  const clampedValue = Math.min(Math.max(0, value), max);
  const percentage = max === 0 ? 0 : (clampedValue / max) * 100;

  // Override variant based on value thresholds for budget-style usage
  let resolvedVariant = variant;
  if (variant === "default") {
    if (percentage >= 100) resolvedVariant = "danger";
    else if (percentage >= 85) resolvedVariant = "warning";
  }

  return (
    <div className={cn("w-full", className)} {...props}>
      {/* Label row */}
      {(label || showPercent) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && (
            <span className="text-xs text-slate-400 font-medium truncate">
              {label}
            </span>
          )}
          {showPercent && (
            <span
              className={cn(
                "text-xs font-semibold tabular-nums ml-auto",
                resolvedVariant === "danger" && "text-red-400",
                resolvedVariant === "warning" && "text-amber-400",
                resolvedVariant === "success" && "text-emerald-400",
                resolvedVariant === "violet" && "text-violet-400",
                resolvedVariant === "default" && "text-slate-400"
              )}
            >
              {percentage.toFixed(0)}%
            </span>
          )}
        </div>
      )}

      {/* Track */}
      <div
        className={cn(
          "w-full rounded-full overflow-hidden",
          heightClasses[size],
          trackClasses[resolvedVariant]
        )}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        {/* Fill */}
        <div
          className={cn(
            "h-full rounded-full transition-all duration-700 ease-out",
            fillClasses[resolvedVariant],
            animated && "animate-pulse"
          )}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
}
