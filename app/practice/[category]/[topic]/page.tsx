import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, FileDown, PlaySquare } from "lucide-react";
import {
  CATEGORY_INFO,
  TEST_TOPICS,
  getTopic,
  type TestCategory,
} from "@/data/testSeries";
import { loadQuestionsForTopic } from "@/lib/questions";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuizEngine } from "@/components/quiz/QuizEngine";

interface PageProps {
  params: Promise<{ category: string; topic: string }>;
}

export async function generateStaticParams() {
  return TEST_TOPICS.map((t) => ({ category: t.category, topic: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, topic: topicSlug } = await params;
  const topic = getTopic(category, topicSlug);
  if (!topic) return { title: "Practice Topic Not Found" };
  return {
    title: `${topic.title} — Free Online Practice Test`,
    description: `${topic.description} Timed MCQ quiz with explanations by MJ Forces Academy.`,
  };
}

export default async function PracticeTopicPage({ params }: PageProps) {
  const { category, topic: topicSlug } = await params;
  const topic = getTopic(category, topicSlug);
  if (!topic) notFound();

  const categoryInfo = CATEGORY_INFO[topic.category as TestCategory];
  const questions = loadQuestionsForTopic(topic.slug);

  return (
    <>
      <section className="bg-green-900 text-white py-10 md:py-12 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              {
                label: "Test Series",
                href: "/army/pma-long-course/test-series",
              },
              { label: categoryInfo.title },
              { label: topic.title },
            ]}
            light
          />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <Badge variant="gold" className="mb-2">
                {categoryInfo.title}
              </Badge>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold">
                {topic.title} — Practice Test
              </h1>
              <p className="mt-2 text-sm sm:text-base text-gray-200 max-w-2xl">
                {topic.description}
              </p>
            </div>
            {topic.notesHref && (
              <Button
                href={topic.notesHref}
                variant="outline"
                size="sm"
                className="border-white/40 text-white hover:bg-white hover:text-green-900 shrink-0"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download Study Notes</span>
              </Button>
            )}
          </div>
        </div>
      </section>

      <Section variant="soft">
        {/* Optional Video Lecture Embed */}
        {topic.youtubeId && (
          <Card className="p-5 mb-8">
            <div className="flex items-center gap-2 mb-3">
              <PlaySquare className="h-5 w-5 text-gold" aria-hidden="true" />
              <h2 className="font-heading text-xl font-bold text-green-900">
                Video Lecture: {topic.title}
              </h2>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${topic.youtubeId}`}
                title={`${topic.title} video lecture`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </Card>
        )}

        <QuizEngine
          topicSlug={topic.slug}
          topicTitle={topic.title}
          questions={questions}
          defaultMinutes={topic.durationMinutes}
        />

        <div className="mt-8 flex items-center justify-between text-sm">
          <Link
            href="/army/pma-long-course/test-series"
            className="inline-flex items-center gap-1.5 font-semibold text-green-900 hover:text-green-700"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>← Back to All Test Series Topics</span>
          </Link>
        </div>
      </Section>
    </>
  );
}

