import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

// ----------------------------------------------------------
// Button variants & sizes
// ----------------------------------------------------------

type ButtonVariant =
  | "default"
  | "outline"
  | "ghost"
  | "destructive"
  | "success"
  | "violet";

type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-900/30 border border-violet-500/30",
  outline:
    "bg-transparent hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-600",
  ghost:
    "bg-transparent hover:bg-slate-800/70 text-slate-300 hover:text-slate-100 border border-transparent",
  destructive:
    "bg-red-600/90 hover:bg-red-500 text-white shadow-lg shadow-red-900/20 border border-red-500/30",
  success:
    "bg-emerald-600/90 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20 border border-emerald-500/30",
  violet:
    "bg-violet-500/15 hover:bg-violet-500/25 text-violet-400 hover:text-violet-300 border border-violet-500/25",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
  md: "h-10 px-4 text-sm rounded-xl gap-2",
  lg: "h-12 px-6 text-base rounded-xl gap-2.5",
  icon: "h-9 w-9 rounded-xl p-0 flex items-center justify-center",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
          "select-none",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            <span className="ml-1">Carregando…</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
