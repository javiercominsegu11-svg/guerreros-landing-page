"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "default" | "lg" | "sm";
}

const base =
  "inline-flex items-center justify-center gap-2 font-mono uppercase tracking-widest2 text-xs font-medium transition-all duration-300 disabled:opacity-40 disabled:pointer-events-none";

const variants: Record<string, string> = {
  primary: "bg-bone text-void hover:bg-tactical hover:text-void",
  outline: "border border-line text-bone hover:border-tactical hover:text-tactical",
  ghost: "text-bone hover:text-tactical",
};

const sizes: Record<string, string> = {
  default: "h-12 px-6",
  lg: "h-14 px-10 text-sm",
  sm: "h-9 px-4",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
