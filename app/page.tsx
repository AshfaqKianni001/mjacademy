import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  FileDown,
  MessageCircle,
  PlayCircle,
  Quote,
  Target,
  Youtube,
} from "lucide-react";
import { withBasePath } from "@/lib/assetPath";
import { siteConfig } from "@/data/site";
import { FORCES, getPopularCourses, type ForceSlug } from "@/data/courses";
import { HOME_FAQS, HOME_TESTIMONIALS } from "@/data/home";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { FadeInUp } from "@/components/home/FadeInUp";

const FORCE_CARDS: { force: ForceSlug; image: string }[] = [
  { force: "army", image: "/images/army/Kakul-RealImage.jpg" },
  { force: "navy", image: "/images/navy/images (3).jpg" },
  { force: "paf", image: "/images/paf/images.jpg" },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Course",
    desc: "Pick your target entry across Pakistan Army, Navy, or PAF and review eligibility.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Learn Concepts",
    desc: "Study test patterns, verbal/non-verbal tricks, and downloadable PDF notes.",
    icon: BookOpen,
  },
  {
    step: "03",
    title: "Practice Timed MCQs",
    desc: "Attempt timed topic tests with instant explanations and progress tracking.",
    icon: Target,
  },
  {
    step: "04",
    title: "Get Selected",
    desc: "Move confidently from Initial Tests to Physical, Medical, and ISSB.",
    icon: Award,
  },
];

export default function HomePage() {
  const popularCourses = getPopularCourses();

  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-green-900 text-white py-14 md:py-22 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeInUp className="lg:col-span-7">
              <Badge variant="gold" className="mb-4">
                Karak, Khyber Pakhtunkhwa • Online & Physical Prep
              </Badge>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
                Disciplined Preparation for{" "}
                <span className="text-gold-light">Pakistan Armed Forces</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                Master Initial Intelligence Tests (Verbal & Non-Verbal), Academic
                MCQs, Physical Standards, and ISSB Interviews with free
                structured practice from{" "}
                <strong className="text-white">MJ Forces Academy</strong>.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Button
                  href="/army/pma-long-course/test-series"
                  variant="primary"
                  size="lg"
                >
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Start Free Test Series</span>
                </Button>
                <Button
                  href={siteConfig.whatsappChannel}
                  external
                  variant="outline"
                  size="lg"
                  className="border-white/40 text-white hover:bg-white hover:text-green-900"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Join WhatsApp Channel</span>
                </Button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-gray-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  27 Practice Topics
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  100% Free Online MCQs
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  Army • Navy • PAF • ISSB
                </span>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1} className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-gold/40 shadow-2xl">
                <Image
                  src={withBasePath("/images/army/hero-cadetsReal.jpg")}
                  alt="Pakistan Armed Forces cadets in parade formation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-green-900/95 via-green-900/60 to-transparent p-5">
                  <p className="text-xs uppercase tracking-widest text-gold-light font-bold">
                    MJ Forces Academy Karak
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    Initial Tests • Physical • Medical • ISSB Coaching
                  </p>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 2. STATS STRIP */}
      <div className="bg-green-800 text-white border-b border-gold/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-2xl sm:text-3xl font-bold text-gold-light">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-gray-200 mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. THREE FORCE CARDS */}
      <Section variant="soft">
        <SectionHeader
          eyebrow="Choose Your Wing"
          title="Prepare for Pakistan Armed Forces"
          subtitle="Select your branch to explore officer, medical, technical, and soldier/sailor/airman preparation tracks."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FORCE_CARDS.map(({ force, image }) => {
            const info = FORCES[force];
            return (
              <Card key={force} hover className="overflow-hidden flex flex-col">
                <div className="relative h-52 w-full">
                  <Image
                    src={withBasePath(image)}
                    alt={info.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <Badge variant="gold">{info.shortName}</Badge>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-heading text-2xl font-bold text-green-900">
                    Join {info.name}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 flex-1 leading-relaxed">
                    {info.tagline}
                  </p>
                  <div className="mt-5">
                    <Button
                      href={`/${info.hubSlug}`}
                      variant="secondary"
                      size="sm"
                      className="w-full"
                    >
                      <span>Explore {info.shortName} Courses</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* 4. POPULAR COURSES */}
      <Section variant="white">
        <SectionHeader
          eyebrow="Most Searched Entries"
          title="Popular Preparation Courses"
          subtitle="Direct access to preparation hubs, eligibility criteria, and free MCQ test series."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularCourses.map((course) => (
            <Card key={`${course.force}-${course.slug}`} hover className="p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <Badge variant="green">{FORCES[course.force].shortName}</Badge>
                <Badge variant="gold">{course.categoryTag}</Badge>
              </div>
              <h3 className="font-heading text-xl font-bold text-green-900">
                {course.name}
              </h3>
              <p className="mt-2 text-sm text-gray-600 flex-1">{course.tagline}</p>
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3 text-sm font-semibold">
                <Link
                  href={`/${course.force}/${course.slug}`}
                  className="text-green-900 hover:text-green-700"
                >
                  Course Hub →
                </Link>
                <Link
                  href={`/${course.force}/${course.slug}/test-series`}
                  className="rounded-lg bg-gold/20 px-3 py-1.5 text-green-900 hover:bg-gold/35 transition-colors"
                >
                  Free Tests
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 5. HOW IT WORKS */}
      <Section variant="soft">
        <SectionHeader
          eyebrow="Structured Roadmap"
          title="How It Works"
          subtitle="A clear four-step system designed for first-time candidates and repeaters alike."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.step} className="p-6 relative">
                <span className="font-heading text-4xl font-bold text-gold/35 absolute top-4 right-5">
                  {item.step}
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-900 text-gold-light mb-4">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-bold text-green-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* 6. FREE RESOURCES */}
      <Section variant="white">
        <SectionHeader
          eyebrow="Study Toolkit"
          title="Free Preparation Resources"
          subtitle="Downloadable study guides, video lectures, and eligibility tools built for candidates."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card hover className="p-6 flex flex-col">
            <FileDown className="h-8 w-8 text-green-700 mb-3" aria-hidden="true" />
            <h3 className="font-heading text-xl font-bold text-green-900">
              PDF Notes & Guides
            </h3>
            <p className="mt-2 text-sm text-gray-600 flex-1">
              Curated verbal, non-verbal, Pak Studies, Islamiat, and ISSB summary
              packs for quick revision.
            </p>
            <Button href="/pdf-notes" variant="outline" size="sm" className="mt-5">
              Browse PDF Notes
            </Button>
          </Card>

          <Card hover className="p-6 flex flex-col">
            <Youtube className="h-8 w-8 text-red-600 mb-3" aria-hidden="true" />
            <h3 className="font-heading text-xl font-bold text-green-900">
              YouTube Video Lectures
            </h3>
            <p className="mt-2 text-sm text-gray-600 flex-1">
              Watch step-by-step solved intelligence tests and interview guidance
              by Muhammad Jehanzeb.
            </p>
            <Button
              href={siteConfig.youtube}
              external
              variant="outline"
              size="sm"
              className="mt-5"
            >
              Visit YouTube Channel
            </Button>
          </Card>

          <Card hover className="p-6 flex flex-col">
            <Calculator className="h-8 w-8 text-gold-dark mb-3" aria-hidden="true" />
            <h3 className="font-heading text-xl font-bold text-green-900">
              Age & BMI Calculator
            </h3>
            <p className="mt-2 text-sm text-gray-600 flex-1">
              Check your exact age and Body Mass Index (BMI) before applying to
              Army, Navy, or PAF entries.
            </p>
            <Button href="/tools" variant="outline" size="sm" className="mt-5">
              Open Eligibility Tools
            </Button>
          </Card>
        </div>
      </Section>

      {/* 7. TESTIMONIALS */}
      <Section variant="soft">
        <SectionHeader
          eyebrow="Student Feedback"
          title="Voices from Our Candidates"
          subtitle="Sample feedback from aspirants preparing across Khyber Pakhtunkhwa and Pakistan."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOME_TESTIMONIALS.map((t) => (
            <Card key={t.name} className="p-6 flex flex-col">
              <Quote className="h-6 w-6 text-gold mb-3" aria-hidden="true" />
              <p className="text-sm text-gray-700 leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 pt-4 border-t border-gray-100">
                <p className="font-heading text-base font-bold text-green-900">
                  {t.name}
                </p>
                <p className="text-xs text-gray-500">
                  {t.course} • {t.location}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 8. FAQ ACCORDION */}
      <Section variant="white">
        <SectionHeader
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about MJ Forces Academy and our free test series."
        />
        <FaqAccordion items={HOME_FAQS} />
      </Section>

      {/* 9. FINAL CTA BANNER */}
      <Section variant="dark" className="border-t border-gold/25">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="gold" className="mb-3">
            Begin Today — 100% Free
          </Badge>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Ready to Start Your Preparation?
          </h2>
          <p className="mt-3 text-gray-200 text-base sm:text-lg">
            Jump straight into timed Verbal, Non-Verbal, and Academic MCQs or
            reach out to MJ Forces Academy in Karak for personal guidance.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Button
              href="/army/pma-long-course/test-series"
              variant="primary"
              size="lg"
            >
              Start Free Test Series
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:bg-white hover:text-green-900"
            >
              Contact Academy
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
