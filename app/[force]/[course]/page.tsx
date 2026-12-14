import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  FileText,
  GraduationCap,
  Lightbulb,
  PlayCircle,
  ShieldCheck,
  UserCheck,
  Users,
  Calendar,
} from "lucide-react";
import { withBasePath } from "@/lib/assetPath";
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
  if (!course) return { title: "Course Not Found" };
  const forceInfo = FORCES[course.force];
  return {
    title: `${course.name} (${forceInfo.shortName}) — Preparation Hub`,
    description: `${course.tagline} Complete selection stages, eligibility overview, preparation tips, and free MCQ test series.`,
  };
}

export default async function CourseHubPage({ params }: PageProps) {
  const { force, course: courseSlug } = await params;
  const course = getCourse(force, courseSlug);
  if (!course) notFound();

  const forceInfo = FORCES[course.force];

  return (
    <>
      {/* Hero */}
      <section className="bg-green-900 text-white py-12 md:py-16 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: `Join ${forceInfo.shortName}`, href: `/${forceInfo.hubSlug}` },
              { label: course.name },
            ]}
            light
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="gold">{forceInfo.name}</Badge>
                <Badge variant="green" className="bg-green-700 text-white border-white/20">
                  {course.categoryTag}
                </Badge>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                {course.name} Preparation Hub
              </h1>
              <p className="mt-3 text-base md:text-lg text-gray-200 leading-relaxed">
                {course.tagline}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={`/${course.force}/${course.slug}/test-series`}
                  variant="primary"
                >
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Start Free Test Series</span>
                </Button>
                <Button
                  href={`/${course.force}/${course.slug}/job-details`}
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white hover:text-green-900"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Job Details & Eligibility</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gold/40 shadow-xl">
                <Image
                  src={withBasePath(course.image)}
                  alt={course.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <Section variant="soft">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <Card className="p-6 md:p-8">
              <h2 className="font-heading text-2xl font-bold text-green-900 mb-3">
                Course Overview
              </h2>
              <p className="text-gray-700 leading-relaxed">{course.overview}</p>
            </Card>

            {/* Selection Stages */}
            <Card className="p-6 md:p-8">
              <h2 className="font-heading text-2xl font-bold text-green-900 mb-5">
                Selection Stages
              </h2>
              <ol className="space-y-3">
                {course.selectionStages.map((stage, index) => (
                  <li
                    key={stage}
                    className="flex items-start gap-3 rounded-xl bg-surface-soft p-3.5 border border-green-900/10"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-900 text-xs font-bold text-gold-light">
                      {index + 1}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-gray-800 pt-0.5">
                      {stage}
                    </span>
                  </li>
                ))}
              </ol>
            </Card>

            {/* Preparation Tips */}
            <Card className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="h-5 w-5 text-gold" aria-hidden="true" />
                <h2 className="font-heading text-2xl font-bold text-green-900">
                  Preparation Tips from MJ Forces Academy
                </h2>
              </div>
              <ul className="space-y-3">
                {course.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-sm sm:text-base text-gray-700">
                    <CheckCircle2
                      className="h-5 w-5 text-green-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Eligibility Summary */}
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-gold" aria-hidden="true" />
                <span>Eligibility Summary</span>
              </h2>
              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Users className="h-4 w-4 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-gray-900">Gender</dt>
                    <dd className="text-gray-600">{course.eligibilitySummary.gender}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap className="h-4 w-4 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-gray-900">Education</dt>
                    <dd className="text-gray-600">{course.eligibilitySummary.education}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="h-4 w-4 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-gray-900">Age Bracket</dt>
                    <dd className="text-gray-600">{course.eligibilitySummary.age}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <UserCheck className="h-4 w-4 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-gray-900">Marital Status</dt>
                    <dd className="text-gray-600">{course.eligibilitySummary.maritalStatus}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 pt-5 border-t border-gray-100 space-y-2.5">
                <Link
                  href={`/${course.force}/${course.slug}/job-details`}
                  className="block w-full text-center rounded-xl bg-green-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition-colors"
                >
                  Full Job Details & How to Apply
                </Link>
                <Link
                  href={`/${course.force}/${course.slug}/test-series`}
                  className="block w-full text-center rounded-xl bg-gold px-4 py-2.5 text-sm font-semibold text-green-900 hover:bg-gold-light transition-colors"
                >
                  Open Free Test Series
                </Link>
              </div>
            </Card>

            {/* Quick ISSB / Notes Card */}
            <Card className="p-6 bg-green-900 text-white border-gold/30">
              <h3 className="font-heading text-lg font-bold text-gold-light mb-2">
                Preparing for ISSB?
              </h3>
              <p className="text-sm text-gray-200 mb-4 leading-relaxed">
                Explore our dedicated ISSB portal covering Psychological tests,
                GTO outdoor tasks, and Interview preparation.
              </p>
              <Button href="/issb" variant="primary" size="sm" className="w-full">
                Visit ISSB Portal
              </Button>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}

