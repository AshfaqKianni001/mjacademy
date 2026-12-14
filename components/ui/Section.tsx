import React from "react";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "white" | "soft" | "dark";
}

export function Section({
  id,
  children,
  className = "",
  variant = "soft",
}: SectionProps) {
  const bgMap = {
    white: "bg-white text-gray-900",
    soft: "bg-surface-soft text-gray-900",
    dark: "bg-green-900 text-white",
  };

  return (
    <section id={id} className={`py-14 md:py-20 ${bgMap[variant]} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl mb-10 md:mb-12 ${alignClass}`}>
      {eyebrow && (
        <span
          className={`inline-block text-xs font-bold uppercase tracking-widest mb-2 ${
            light ? "text-gold-light" : "text-green-700"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-heading text-3xl md:text-4xl font-bold tracking-tight ${
          light ? "text-white" : "text-green-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base md:text-lg leading-relaxed ${
            light ? "text-gray-200" : "text-gray-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

