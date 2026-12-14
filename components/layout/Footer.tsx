import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Youtube, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-green-900 text-gray-200 border-t-4 border-gold">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & About */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src={siteConfig.logo}
                alt="MJ Forces Academy Logo"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full border border-gold/60"
              />
              <div>
                <span className="block font-heading text-lg font-bold text-white">
                  MJ FORCES <span className="text-gold-light">ACADEMY</span>
                </span>
                <span className="block text-xs text-gray-300">
                  Karak, Khyber Pakhtunkhwa
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              Structured initial test preparation, free online MCQ series, and
              ISSB guidance for dedicated candidates aspiring to serve in the
              Pakistan Armed Forces.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MJ Forces Academy YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-green-800 text-gold-light hover:bg-gold hover:text-green-900 transition-colors"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MJ Forces Academy WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-green-800 text-gold-light hover:bg-gold hover:text-green-900 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links by Force */}
          <div>
            <h3 className="font-heading text-base font-bold uppercase tracking-wider text-gold-light mb-4">
              Forces Preparation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/join-army" className="hover:text-gold-light transition-colors">
                  Join Pakistan Army
                </Link>
              </li>
              <li>
                <Link href="/army/pma-long-course" className="hover:text-gold-light transition-colors">
                  PMA Long Course
                </Link>
              </li>
              <li>
                <Link href="/join-navy" className="hover:text-gold-light transition-colors">
                  Join Pakistan Navy
                </Link>
              </li>
              <li>
                <Link href="/navy/pn-cadet" className="hover:text-gold-light transition-colors">
                  PN Cadet Course
                </Link>
              </li>
              <li>
                <Link href="/join-paf" className="hover:text-gold-light transition-colors">
                  Join Pakistan Air Force
                </Link>
              </li>
              <li>
                <Link href="/paf/gdp" className="hover:text-gold-light transition-colors">
                  PAF General Duty Pilot (GDP)
                </Link>
              </li>
            </ul>
          </div>

          {/* Free Preparation Links */}
          <div>
            <h3 className="font-heading text-base font-bold uppercase tracking-wider text-gold-light mb-4">
              Free Resources
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/army/pma-long-course/test-series" className="hover:text-gold-light transition-colors">
                  Free Online Test Series
                </Link>
              </li>
              <li>
                <Link href="/issb" className="hover:text-gold-light transition-colors">
                  ISSB Preparation Portal
                </Link>
              </li>
              <li>
                <Link href="/pdf-notes" className="hover:text-gold-light transition-colors">
                  Download PDF Notes
                </Link>
              </li>
              <li>
                <Link href="/cadet-colleges" className="hover:text-gold-light transition-colors">
                  Cadet Colleges Prep
                </Link>
              </li>
              <li>
                <Link href="/latest-jobs" className="hover:text-gold-light transition-colors">
                  Latest Forces Jobs
                </Link>
              </li>
              <li>
                <Link href="/tools" className="hover:text-gold-light transition-colors">
                  Age & BMI Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-base font-bold uppercase tracking-wider text-gold-light mb-4">
              Contact Academy
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold-light shrink-0" aria-hidden="true" />
                <a href={siteConfig.phoneHref} className="hover:text-gold-light">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold-light shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-gold-light break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Legal */}
        <div className="mt-10 pt-6 border-t border-white/15">
          <p className="text-xs text-gray-300 bg-green-800/60 border border-gold/25 rounded-xl px-4 py-3 mb-5">
            <strong className="text-gold-light">Disclaimer:</strong>{" "}
            {siteConfig.disclaimer}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <p>© {year} {siteConfig.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy-policy" className="hover:text-gold-light">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-gold-light">
                Terms of Use
              </Link>
              <Link href="/disclaimer" className="hover:text-gold-light">
                Disclaimer
              </Link>
              <Link href="/contact" className="hover:text-gold-light">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

