import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  light?: boolean;
}

export function Breadcrumbs({ items, light = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${
          light ? "text-gray-200" : "text-gray-600"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`inline-flex items-center gap-1 hover:underline ${
              light ? "hover:text-gold-light" : "hover:text-green-900"
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            {item.href ? (
              <Link
                href={item.href}
                className={`hover:underline ${
                  light ? "hover:text-gold-light" : "hover:text-green-900"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={`font-medium ${
                  light ? "text-gold-light" : "text-green-900"
                }`}
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

