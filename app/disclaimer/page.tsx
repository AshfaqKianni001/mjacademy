import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Official non-affiliation disclaimer for MJ Forces Academy.",
};

export default function DisclaimerPage() {
  return (
    <Section variant="soft">
      <Breadcrumbs items={[{ label: "Disclaimer" }]} />
      <Card className="p-6 md:p-10 max-w-4xl">
        <h1 className="font-heading text-3xl font-bold text-green-900 mb-4">
          Disclaimer
        </h1>
        <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
          <p className="font-semibold text-green-900 bg-green-50 border border-green-700/20 rounded-xl p-4">
            {siteConfig.disclaimer}
          </p>
          <p>
            {siteConfig.name} ({siteConfig.location}) is a private coaching and
            educational preparation platform. All trademarks, service branch
            names, and official portal links belong to their respective
            institutions.
          </p>
          <p>
            While we strive to keep eligibility summaries and test patterns
            accurate and up to date, official recruitment advertisements
            published by Pakistan Army, Pakistan Navy, Pakistan Air Force, and
            ISSB always take precedence.
          </p>
        </div>
      </Card>
    </Section>
  );
}

