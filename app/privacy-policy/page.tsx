import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for MJ Forces Academy.",
};

export default function PrivacyPolicyPage() {
  return (
    <Section variant="soft">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <Card className="p-6 md:p-10 max-w-4xl">
        <h1 className="font-heading text-3xl font-bold text-green-900 mb-4">
          Privacy Policy
        </h1>
        <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
          <p>
            {siteConfig.name} respects your privacy. This website provides free
            educational resources and online practice quizzes for candidates
            preparing for Pakistan Armed Forces examinations.
          </p>
          <h2 className="font-heading text-xl font-bold text-green-900 pt-2">
            1. Local Quiz Progress
          </h2>
          <p>
            Your quiz answers, marked questions, and best scores are stored
            locally in your browser via <code>localStorage</code> so you can
            review your progress. This data stays on your device.
          </p>
          <h2 className="font-heading text-xl font-bold text-green-900 pt-2">
            2. Contact Form Information
          </h2>
          <p>
            When you submit an inquiry via our contact form, we collect only the
            name, phone/WhatsApp number, optional email, and message you provide
            in order to respond to your inquiry.
          </p>
          <h2 className="font-heading text-xl font-bold text-green-900 pt-2">
            3. Contact Us
          </h2>
          <p>
            For any privacy questions, email{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-green-700 font-semibold underline"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </Card>
    </Section>
  );
}

