import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, CheckCircle2 } from "lucide-react";
import { withBasePath } from "@/lib/assetPath";
import { FORCES, getCoursesByForce, type ForceSlug } from "@/data/courses";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function ForceListingPage({ force }: { force: ForceSlug }) {
  const info = FORCES[force];
  const courses = getCoursesByForce(force);

  return (
    <>
      <section className="bg-green-900 text-white py-12 md:py-16 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: `Join ${info.shortName}` }]} light />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <Badge variant="gold" className="mb-3">
                {info.name} Preparation
              </Badge>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                Join {info.name}
              </h1>
              <p className="mt-3 text-base md:text-lg text-gray-200 leading-relaxed max-w-2xl">
                {info.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`/${force}/${courses[0].slug}/test-series`} variant="primary">
                  Start Free Test Series
                </Button>
                <Button href={info.officialPortal} external variant="outline" className="border-white/40 text-white hover:bg-white hover:text-green-900">
                  Official Portal
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gold/40 shadow-xl">
                <Image
                  src={withBasePath(info.heroImage)}
                  alt={info.name}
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

      <Section variant="soft">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-green-900">
              All {info.shortName} Courses ({courses.length})
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Select a course to view its preparation hub, job eligibility, or free MCQ test series.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.slug} hover className="flex flex-col overflow-hidden">
              <div className="relative h-44 w-full bg-green-900/10">
                <Image
                  src={withBasePath(course.image)}
                  alt={course.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="gold" className="bg-white/95 backdrop-blur-xs">
                    {course.categoryTag}
                  </Badge>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-heading text-xl font-bold text-green-900">
                  {course.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2 flex-1">
                  {course.tagline}
                </p>

                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2 text-xs font-semibold">
                  <Link
                    href={`/${force}/${course.slug}`}
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-green-50 px-2 py-2 text-green-900 hover:bg-green-100 transition-colors"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hub</span>
                  </Link>
                  <Link
                    href={`/${force}/${course.slug}/job-details`}
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-gray-100 px-2 py-2 text-gray-800 hover:bg-gray-200 transition-colors"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Details</span>
                  </Link>
                  <Link
                    href={`/${force}/${course.slug}/test-series`}
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-gold/20 px-2 py-2 text-green-900 hover:bg-gold/35 transition-colors"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tests</span>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-white border border-green-900/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-card">
          <div>
            <h3 className="font-heading text-lg font-bold text-green-900">
              Need Personal Guidance in Karak?
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Join our physical & online classes at MJ Forces Academy for complete initial & ISSB coaching.
            </p>
          </div>
          <Button href="/contact" variant="secondary" className="shrink-0">
            <span>Contact Academy</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Section>
    </>
  );
}

