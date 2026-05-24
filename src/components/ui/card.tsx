import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

// ----------------------------------------------------------
// Card
// ----------------------------------------------------------

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "bordered" | "flat";
}

export function Card({ className, variant = "default", children, ...props }: CardProps) {
  const variantClasses = {
    default:
      "bg-slate-900 border border-slate-800 shadow-xl shadow-black/20",
    glass:
      "bg-slate-900/60 backdrop-blur-md border border-slate-700/50 shadow-xl shadow-black/20",
    bordered:
      "bg-slate-900 border-2 border-slate-700 shadow-lg shadow-black/10",
    flat:
      "bg-slate-800/50 border border-slate-800/80",
  };

  return (
    <div
      className={cn(
        "rounded-2xl overflow-hidden",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ----------------------------------------------------------
// CardHeader
// ----------------------------------------------------------

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export function CardHeader({ className, children, ...props }: CardHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col space-y-1 p-5 pb-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ----------------------------------------------------------
// CardTitle
// ----------------------------------------------------------

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function CardTitle({
  className,
  children,
  as: Tag = "h3",
  ...props
}: CardTitleProps) {
  return (
    <Tag
      className={cn(
        "text-base font-semibold leading-tight tracking-tight text-slate-100",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

// ----------------------------------------------------------
// CardDescription
// ----------------------------------------------------------

interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

export function CardDescription({
  className,
  children,
  ...props
}: CardDescriptionProps) {
  return (
    <p
      className={cn("text-sm text-slate-400 leading-snug", className)}
      {...props}
    >
      {children}
    </p>
  );
}

// ----------------------------------------------------------
// CardContent
// ----------------------------------------------------------

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  noPadding?: boolean;
}

export function CardContent({
  className,
  children,
  noPadding = false,
  ...props
}: CardContentProps) {
  return (
    <div
      className={cn(!noPadding && "p-5", className)}
      {...props}
    >
      {children}
    </div>
  );
}

// ----------------------------------------------------------
// CardFooter
// ----------------------------------------------------------

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export function CardFooter({ className, children, ...props }: CardFooterProps) {
  return (
    <div
      className={cn(
        "flex items-center px-5 py-3 border-t border-slate-800/70 bg-slate-950/30",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
