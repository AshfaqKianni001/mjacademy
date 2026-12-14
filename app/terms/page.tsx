import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for MJ Forces Academy.",
};

export default function TermsPage() {
  return (
    <Section variant="soft">
      <Breadcrumbs items={[{ label: "Terms of Use" }]} />
      <Card className="p-6 md:p-10 max-w-4xl">
        <h1 className="font-heading text-3xl font-bold text-green-900 mb-4">
          Terms of Use
        </h1>
        <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
          <p>
            By accessing {siteConfig.name}, you agree to use our study guides,
            practice quizzes, and tools solely for personal educational
            preparation.
          </p>
          <h2 className="font-heading text-xl font-bold text-green-900 pt-2">
            Educational Purpose Only
          </h2>
          <p>
            All practice questions, test patterns, and study summaries are
            original educational materials created to help candidates practice.
            They do not represent leaked or official examination papers.
          </p>
          <h2 className="font-heading text-xl font-bold text-green-900 pt-2">
            Verification of Official Rules
          </h2>
          <p>
            Candidates must verify all eligibility rules, age limits, physical
            standards, and registration deadlines on official Pakistan Army,
            Navy, and PAF recruitment portals.
          </p>
        </div>
      </Card>
    </Section>
  );
}

