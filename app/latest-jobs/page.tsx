import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ExternalLink } from "lucide-react";
import { LATEST_JOBS } from "@/data/home";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Latest Forces Jobs — Army, Navy & PAF Announcements",
  description:
    "Track Pakistan Army, Pakistan Navy, and Pakistan Air Force recruitment entries and verify official registration portals.",
};

export default function LatestJobsPage() {
  return (
    <>
      <section className="bg-green-900 text-white py-12 md:py-16 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Latest Jobs" }]} light />
          <Badge variant="gold" className="mb-3">
            Recruitment Tracker
          </Badge>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold">
            Latest Pakistan Armed Forces Jobs
          </h1>
          <p className="mt-3 text-base md:text-lg text-gray-200 max-w-2xl">
            Overview of major induction cycles across Army, Navy, and PAF with
            direct links to preparation guides and official portals.
          </p>
        </div>
      </section>

      <Section variant="soft">
        <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-sm text-amber-900">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
          <p>
            <strong>Note:</strong> Always confirm active registration dates and
            official advertisements directly on{" "}
            <a href="https://www.joinpakarmy.gov.pk" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
              joinpakarmy.gov.pk
            </a>
            ,{" "}
            <a href="https://www.joinpaknavy.gov.pk" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
              joinpaknavy.gov.pk
            </a>
            , or{" "}
            <a href="https://www.joinpaf.gov.pk" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
              joinpaf.gov.pk
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LATEST_JOBS.map((job) => (
            <Card key={job.title} hover className="p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <Badge variant="green">{job.force}</Badge>
                <Badge variant="gold">{job.category}</Badge>
              </div>
              <h2 className="font-heading text-xl font-bold text-green-900">
                {job.title}
              </h2>
              <p className="mt-2 text-sm text-gray-600 flex-1">
                <strong>Eligibility:</strong> {job.eligibility}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Status: {job.status}
              </p>
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3 text-sm font-semibold">
                <Link
                  href={job.courseHref}
                  className="text-green-900 hover:text-green-700"
                >
                  Job Details →
                </Link>
                <a
                  href={job.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-green-700 hover:underline"
                >
                  <span>Official Site</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}

