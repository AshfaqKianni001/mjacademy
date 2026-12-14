"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Shield,
  Anchor,
  Plane,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { COURSES, FORCES, type ForceSlug } from "@/data/courses";

export interface ForceMenuGroup {
  force: ForceSlug;
  label: string;
  hubHref: string;
  tagline: string;
  courses: { slug: string; name: string; shortTag?: string }[];
}

const FORCE_ORDER: ForceSlug[] = ["army", "navy", "paf"];

export const FORCES_MENU: ForceMenuGroup[] = FORCE_ORDER.map((force) => {
  const info = FORCES[force];
  const labelMap: Record<ForceSlug, string> = {
    army: "Join Army",
    navy: "Join Navy",
    paf: "Join PAF",
  };
  return {
    force,
    label: labelMap[force],
    hubHref: `/${info.hubSlug}`,
    tagline: info.tagline,
    courses: COURSES.filter((c) => c.force === force).map((c) => ({
      slug: c.slug,
      name: c.name,
      shortTag: c.categoryTag,
    })),
  };
});

function ForceIcon({ force }: { force: ForceMenuGroup["force"] }) {
  if (force === "army") return <Shield className="h-4 w-4 text-gold" aria-hidden="true" />;
  if (force === "navy") return <Anchor className="h-4 w-4 text-gold" aria-hidden="true" />;
  return <Plane className="h-4 w-4 text-gold" aria-hidden="true" />;
}

export function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>("army");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-green-900 text-white shadow-md border-b border-gold/25">
      {/* Top utility bar */}
      <div className="bg-green-900/95 border-b border-white/10 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-gray-200">
          <span className="truncate">
            MJ Forces Academy — {siteConfig.location}
          </span>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1 hover:text-gold-light transition-colors"
            >
              <Phone className="h-3 w-3 text-gold-light" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
            <Link
              href="/latest-jobs"
              className="hidden sm:inline-block text-gold-light hover:underline font-medium"
            >
              Latest Jobs
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg"
          >
            <Image
              src={siteConfig.logo}
              alt="MJ Forces Academy Logo"
              width={44}
              height={44}
              className="h-11 w-11 rounded-full border border-gold/60 bg-green-900"
              priority
            />
            <div className="leading-tight">
              <span className="block font-heading text-lg font-bold tracking-wide text-white">
                MJ FORCES <span className="text-gold-light">ACADEMY</span>
              </span>
              <span className="block text-[11px] text-gray-300 tracking-wider uppercase">
                Karak • KP
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
            onMouseLeave={() => setActiveMenu(null)}
          >
            {FORCES_MENU.map((group) => {
              const isOpen = activeMenu === group.force;
              return (
                <div
                  key={group.force}
                  className="relative"
                  onMouseEnter={() => setActiveMenu(group.force)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveMenu(isOpen ? null : group.force)
                    }
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isOpen
                        ? "bg-green-700 text-gold-light"
                        : "text-white hover:bg-green-700/70 hover:text-gold-light"
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-[480px] z-50">
                      <div className="rounded-2xl bg-white text-gray-900 shadow-2xl border border-green-900/15 p-5">
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                          <div>
                            <div className="flex items-center gap-2 font-heading text-base font-bold text-green-900">
                              <ForceIcon force={group.force} />
                              <span>{group.label} Courses</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-0.5">
                              {group.tagline}
                            </p>
                          </div>
                          <Link
                            href={group.hubHref}
                            onClick={() => setActiveMenu(null)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 hover:text-green-900"
                          >
                            <span>View All</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          {group.courses.map((course) => (
                            <Link
                              key={course.slug}
                              href={`/${group.force}/${course.slug}`}
                              onClick={() => setActiveMenu(null)}
                              className="group flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-green-50 transition-colors"
                            >
                              <span className="font-medium text-gray-800 group-hover:text-green-900 truncate">
                                {course.name}
                              </span>
                              {course.shortTag && (
                                <span className="ml-2 shrink-0 rounded bg-gold/15 px-1.5 py-0.5 text-[10px] font-semibold text-green-900">
                                  {course.shortTag}
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/issb"
              className="px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-green-700/70 hover:text-gold-light transition-colors"
            >
              ISSB
            </Link>
            <Link
              href="/pdf-notes"
              className="px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-green-700/70 hover:text-gold-light transition-colors"
            >
              PDF Notes
            </Link>
            <Link
              href="/tools"
              className="px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-green-700/70 hover:text-gold-light transition-colors"
            >
              Tools
            </Link>
            <Link
              href="/about"
              className="px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-green-700/70 hover:text-gold-light transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-green-700/70 hover:text-gold-light transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <Link
              href="/army/pma-long-course/test-series"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gold px-4 py-2 text-sm font-semibold text-green-900 hover:bg-gold-light transition-colors shadow-sm"
            >
              Free Test Series
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-in Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-green-900 text-white shadow-2xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
              <div className="flex items-center gap-2.5">
                <Image
                  src={siteConfig.logo}
                  alt="MJ Forces Academy"
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full border border-gold/60"
                />
                <span className="font-heading text-base font-bold">
                  MJ FORCES <span className="text-gold-light">ACADEMY</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-2 text-gray-200 hover:bg-green-700"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 space-y-2 flex-1">
              {FORCES_MENU.map((group) => {
                const expanded = mobileAccordion === group.force;
                return (
                  <div
                    key={group.force}
                    className="rounded-xl bg-green-800/60 border border-white/10 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileAccordion(expanded ? null : group.force)
                      }
                      className="w-full flex items-center justify-between px-4 py-3 text-left font-semibold text-sm"
                    >
                      <span className="flex items-center gap-2">
                        <ForceIcon force={group.force} />
                        {group.label}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          expanded ? "rotate-180 text-gold-light" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {expanded && (
                      <div className="px-3 pb-3 space-y-1 border-t border-white/10 pt-2">
                        <Link
                          href={group.hubHref}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-3 py-1.5 text-xs font-semibold text-gold-light hover:bg-green-700/60"
                        >
                          All {group.label} Courses →
                        </Link>
                        {group.courses.map((course) => (
                          <Link
                            key={course.slug}
                            href={`/${group.force}/${course.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-1.5 text-sm text-gray-100 hover:bg-green-700/60"
                          >
                            {course.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-2 space-y-1 border-t border-white/15">
                {[
                  { label: "ISSB Preparation", href: "/issb" },
                  { label: "Cadet Colleges", href: "/cadet-colleges" },
                  { label: "Latest Jobs", href: "/latest-jobs" },
                  { label: "PDF Notes", href: "/pdf-notes" },
                  { label: "Eligibility & BMI Tools", href: "/tools" },
                  { label: "About Academy", href: "/about" },
                  { label: "Contact Us", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-gray-100 hover:bg-green-700/70"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-white/15 space-y-2">
              <Link
                href="/army/pma-long-course/test-series"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center rounded-xl bg-gold py-2.5 text-sm font-semibold text-green-900"
              >
                Start Free Test Series
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
