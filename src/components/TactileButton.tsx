/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, HTMLMotionProps } from "motion/react";

interface TactileButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "glass" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  glow?: boolean;
}

export default function TactileButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  glow = false,
  onClick,
  disabled,
  ...props
}: TactileButtonProps) {
  const baseStyles =
    "relative inline-flex items-center justify-center font-sans font-medium rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050509] select-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

  const sizeStyles = {
    sm: "px-4 py-1.5 text-xs gap-1.5",
    md: "px-6 py-2.5 text-xs sm:text-sm gap-2",
    lg: "px-8 py-3.5 text-sm sm:text-base gap-2.5",
  }[size];

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-amber-400 via-amber-300 to-rose-400 text-neutral-950 font-semibold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:brightness-110",
    secondary:
      "bg-white/10 hover:bg-white/15 text-white border border-white/15 hover:border-white/25 backdrop-blur-md",
    glass:
      "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-amber-400/40 backdrop-blur-xl shadow-md",
    outline:
      "bg-transparent hover:bg-amber-400/10 text-neutral-200 hover:text-amber-300 border border-white/20 hover:border-amber-400/50",
    ghost:
      "bg-transparent hover:bg-white/10 text-neutral-300 hover:text-white",
  }[variant];

  const glowStyles = glow
    ? "after:absolute after:inset-0 after:rounded-full after:bg-amber-400/30 after:blur-md after:-z-10 hover:after:opacity-100 after:opacity-0 after:transition-opacity"
    : "";

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${glowStyles} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
