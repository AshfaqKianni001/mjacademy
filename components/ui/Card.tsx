import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`rounded-card bg-white border border-green-900/10 shadow-card ${
        hover
          ? "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover hover:border-gold/60"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

