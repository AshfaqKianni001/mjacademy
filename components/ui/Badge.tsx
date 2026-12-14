import React from "react";

type BadgeVariant = "gold" | "green" | "neutral" | "warning";

const badgeStyles: Record<BadgeVariant, string> = {
  gold: "bg-gold/15 text-green-900 border border-gold/40",
  green: "bg-green-100 text-green-900 border border-green-700/20",
  neutral: "bg-gray-100 text-gray-700 border border-gray-200",
  warning: "bg-amber-50 text-amber-800 border border-amber-200",
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({
  children,
  variant = "green",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

