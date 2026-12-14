import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  Calendar,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  ListChecks,
  PlayCircle,
  Ruler,
} from "lucide-react";
import { COURSES, FORCES, getCourse } from "@/data/courses";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

interface PageProps {
  params: Promise<{ force: string; course: string }>;
}

export async function generateStaticParams() {
  return COURSES.map((c) => ({ force: c.force, course: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { force, course: courseSlug } = await params;
  const course = getCourse(force, courseSlug);
  if (!course) return { title: "Job Details Not Found" };
  return {
    title: `${course.name} — Job Details, Eligibility & Registration`,
    description: `Check ${course.name} age limit, education, physical standards, how to apply, and important dates.`,
  };
}

export default async function CourseJobDetailsPage({ params }: PageProps) {
  const { force, course: courseSlug } = await params;
  const course = getCourse(force, courseSlug);
  if (!course) notFound();

  const forceInfo = FORCES[course.force];
  const { jobDetails } = course;

  return (
    <>
      <section className="bg-green-900 text-white py-10 md:py-14 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: `Join ${forceInfo.shortName}`, href: `/${forceInfo.hubSlug}` },
              { label: course.name, href: `/${course.force}/${course.slug}` },
              { label: "Job Details & Registration" },
            ]}
            light
          />
          <Badge variant="gold" className="mb-3">
            {forceInfo.name} • Eligibility & Registration
          </Badge>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold">
            {course.name} — Job Details
          </h1>
          <p className="mt-2 text-gray-200 max-w-2xl">
            Complete eligibility criteria, physical standards, and step-by-step
            registration guidance.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              href={`/${course.force}/${course.slug}/test-series`}
              variant="primary"
              size="sm"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              <span>Practice Free MCQs</span>
            </Button>
            <Button
              href={jobDetails.officialSourceUrl}
              external
              variant="outline"
              size="sm"
              className="border-white/40 text-white hover:bg-white hover:text-green-900"
            >
              <span>{jobDetails.officialSourceName}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <Section variant="soft">
        {/* Official Source Verification Notice */}
        <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:p-5 flex items-start gap-3 text-amber-900">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
          <div className="text-sm leading-relaxed">
            <strong>Official Verification Notice:</strong> Recruitment criteria,
            age relaxations, and registration deadlines are updated by the
            respective selection directorates in each batch advertisement.
            Always verify final dates and requirements on the{" "}
            <a
              href={jobDetails.officialSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold hover:text-amber-950"
            >
              {jobDetails.officialSourceName}
            </a>
            .
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Age & Education */}
          <Card className="p-6">
            <h2 className="font-heading text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-gold" aria-hidden="true" />
              <span>Age & Educational Qualification</span>
            </h2>
            <div className="space-y-4 text-sm">
              <div className="rounded-xl bg-surface-soft p-4 border border-green-900/10">
                <p className="font-semibold text-green-900 mb-1">Age Limit</p>
                <p className="text-gray-700">{jobDetails.ageLimit}</p>
              </div>
              <div className="rounded-xl bg-surface-soft p-4 border border-green-900/10">
                <p className="font-semibold text-green-900 mb-1">Education</p>
                <p className="text-gray-700">{jobDetails.education}</p>
              </div>
            </div>
          </Card>

          {/* Physical Standards */}
          <Card className="p-6">
            <h2 className="font-heading text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
              <HeartPulse className="h-5 w-5 text-gold" aria-hidden="true" />
              <span>Physical & Medical Standards</span>
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-surface-soft p-3.5 border border-green-900/10">
                <dt className="font-semibold text-green-900 flex items-center gap-1.5">
                  <Ruler className="h-4 w-4 text-green-700" aria-hidden="true" />
                  Height
                </dt>
                <dd className="mt-1 text-gray-700">{jobDetails.physicalStandards.height}</dd>
              </div>
              <div className="rounded-xl bg-surface-soft p-3.5 border border-green-900/10">
                <dt className="font-semibold text-green-900">Weight</dt>
                <dd className="mt-1 text-gray-700">{jobDetails.physicalStandards.weight}</dd>
              </div>
              <div className="rounded-xl bg-surface-soft p-3.5 border border-green-900/10">
                <dt className="font-semibold text-green-900">Vision</dt>
                <dd className="mt-1 text-gray-700">{jobDetails.physicalStandards.vision}</dd>
              </div>
              <div className="rounded-xl bg-surface-soft p-3.5 border border-green-900/10">
                <dt className="font-semibold text-green-900">Physical Test</dt>
                <dd className="mt-1 text-gray-700">{jobDetails.physicalStandards.running}</dd>
              </div>
            </dl>
          </Card>

          {/* How to Apply */}
          <Card className="p-6">
            <h2 className="font-heading text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
              <ListChecks className="h-5 w-5 text-gold" aria-hidden="true" />
              <span>How to Apply</span>
            </h2>
            <ol className="space-y-3 text-sm">
              {jobDetails.howToApply.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-900 text-xs font-bold text-gold-light">
                    {i + 1}
                  </span>
                  <span className="text-gray-700 pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </Card>

          {/* Important Dates */}
          <Card className="p-6">
            <h2 className="font-heading text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-gold" aria-hidden="true" />
              <span>Important Dates</span>
            </h2>
            <div className="space-y-3 text-sm">
              {jobDetails.importantDates.map((d) => (
                <div
                  key={d.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-xl bg-surface-soft p-3.5 border border-green-900/10"
                >
                  <span className="font-semibold text-green-900">{d.label}</span>
                  <span className="text-gray-700">{d.value}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-gray-500">
              Need help checking eligibility? Try our{" "}
              <a href="/tools" className="text-green-700 font-semibold underline">
                Age & BMI Calculator
              </a>
              .
            </p>
          </Card>
        </div>
      </Section>
    </>
  );
}

