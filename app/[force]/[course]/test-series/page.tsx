import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Brain, Clock, HelpCircle, Shapes } from "lucide-react";
import { COURSES, FORCES, getCourse } from "@/data/courses";
import {
  CATEGORY_INFO,
  getTopicsByCategory,
  type TestCategory,
} from "@/data/testSeries";
import { getTopicQuestionCount } from "@/lib/questions";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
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
  if (!course) return { title: "Test Series Not Found" };
  return {
    title: `${course.name} — Free Online Test Series & MCQs`,
    description: `Practice free Verbal Intelligence, Non-Verbal Intelligence, and Academic MCQs for ${course.name}.`,
  };
}

const CATEGORIES: TestCategory[] = ["verbal", "non-verbal", "academic"];

export default async function CourseTestSeriesPage({ params }: PageProps) {
  const { force, course: courseSlug } = await params;
  const course = getCourse(force, courseSlug);
  if (!course) notFound();

  const forceInfo = FORCES[course.force];
  const patternCards = [
    {
      ...course.testPattern.verbal,
      icon: Brain,
    },
    {
      ...course.testPattern.nonVerbal,
      icon: Shapes,
    },
    {
      ...course.testPattern.academic,
      icon: BookOpen,
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-green-900 text-white py-12 md:py-16 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: `Join ${forceInfo.shortName}`, href: `/${forceInfo.hubSlug}` },
              { label: course.name, href: `/${course.force}/${course.slug}` },
              { label: "Free Test Series" },
            ]}
            light
          />
          <Badge variant="gold" className="mb-3">
            {forceInfo.name} • Free MCQ Practice
          </Badge>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold">
            {course.name} — Free Test Series
          </h1>
          <p className="mt-3 text-base md:text-lg text-gray-200 max-w-2xl">
            {course.tagline}
          </p>
        </div>
      </section>

      {/* Initial Test Pattern */}
      <Section variant="white">
        <div className="mb-8">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-green-900">
            Initial Test Pattern
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            General structure of the computer-based initial screening test. Always confirm exact counts on your official exam slip.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {patternCards.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="p-6 border-t-4 border-t-gold">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-900 text-gold-light">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-green-900">
                    {item.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="green">
                    <HelpCircle className="h-3 w-3" aria-hidden="true" />
                    {item.mcqs}
                  </Badge>
                  <Badge variant="gold">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {item.time}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{item.note}</p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Category Topic Grids */}
      <Section variant="soft">
        <div className="space-y-14">
          {CATEGORIES.map((category) => {
            const meta = CATEGORY_INFO[category];
            const topics = getTopicsByCategory(category);

            return (
              <div key={category}>
                <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-green-900">
                      {meta.title} ({meta.count})
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">{meta.subtitle}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {topics.map((topic, idx) => {
                    const qCount = getTopicQuestionCount(topic.slug);
                    const comingSoon = qCount === 0;

                    return (
                      <Link
                        key={topic.slug}
                        href={`/practice/${topic.category}/${topic.slug}`}
                        className="group block"
                      >
                        <Card
                          hover
                          className="p-5 h-full flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className="text-xs font-bold text-green-700">
                                #{String(idx + 1).padStart(2, "0")}
                              </span>
                              {comingSoon ? (
                                <Badge variant="warning">Coming Soon</Badge>
                              ) : (
                                <Badge variant="green">{qCount} MCQs</Badge>
                              )}
                            </div>
                            <h3 className="font-heading text-lg font-bold text-green-900 group-hover:text-green-700">
                              {topic.title}
                            </h3>
                            <p className="mt-1.5 text-xs sm:text-sm text-gray-600 line-clamp-2">
                              {topic.description}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-green-900">
                            <span>{topic.durationMinutes} Mins Practice</span>
                            <span className="inline-flex items-center gap-1 text-green-700 group-hover:translate-x-0.5 transition-transform">
                              Start <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}

