import React from "react";
import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EligibilityTools } from "@/components/tools/EligibilityTools";

export const metadata: Metadata = {
  title: "Age & BMI Eligibility Tools",
  description:
    "Free age calculator and BMI checker for Pakistan Army, Navy, and PAF candidates.",
};

export default function ToolsPage() {
  return (
    <>
      <section className="bg-green-900 text-white py-12 md:py-16 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Eligibility Tools" }]} light />
          <Badge variant="gold" className="mb-3">
            Candidate Utilities
          </Badge>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold">
            Age & BMI Eligibility Tools
          </h1>
          <p className="mt-3 text-base md:text-lg text-gray-200 max-w-2xl">
            Verify your exact age against recruitment cut-off dates and check
            your Body Mass Index (BMI) before appearing for initial tests.
          </p>
        </div>
      </section>

      <Section variant="soft">
        <EligibilityTools />
      </Section>
    </>
  );
}

