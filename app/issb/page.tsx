import React from "react";
import type { Metadata } from "next";
import { Brain, Compass, MessageSquare, CheckCircle2, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "ISSB Preparation Portal — Psychological, GTO & Interview",
  description:
    "Structured ISSB preparation guide covering Psychological tests (WAT, TAT, SCT), GTO indoor/outdoor tasks, and Deputy President interview.",
};

const ISSB_DAYS = [
  {
    day: "Day 1",
    title: "Arrival & Documentation",
    points: [
      "Document verification and chest number allotment",
      "Filling out bio-data & personal history forms honestly",
      "Briefing on ISSB schedule and code of conduct",
    ],
  },
  {
    day: "Day 2",
    title: "Psychological Tests",
    points: [
      "Word Association Test (WAT): positive, natural reactions in seconds",
      "Thematic Apperception Test (TAT / Picture Story): practical hero & constructive outcome",
      "Sentence Completion Test (SCT) & Self-Description",
      "Mechanical Aptitude Test (MAT) / OIR",
    ],
  },
  {
    day: "Day 3",
    title: "GTO Indoor & Outdoor Tasks (Part 1)",
    points: [
      "Group Discussion (English & Urdu) on current/social topics",
      "Group Planning Exercise (Model Room) — practical time/resource solution",
      "Progressive Group Tasks (PGT) & Half Group Task (HGT)",
      "Deputy President (DP) Interview begins",
    ],
  },
  {
    day: "Day 4",
    title: "GTO Tasks (Part 2) & Final Interviews",
    points: [
      "Individual Obstacles (9–10 obstacles — stamina & technique)",
      "Command Task & Final Group Task (FGT)",
      "Remaining DP & Psychologist Interviews",
    ],
  },
];

export default function IssbPage() {
  return (
    <>
      <section className="bg-green-900 text-white py-12 md:py-16 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "ISSB Preparation Portal" }]} light />
          <Badge variant="gold" className="mb-3">
            Inter Services Selection Board
          </Badge>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold">
            ISSB Preparation Portal
          </h1>
          <p className="mt-3 text-base md:text-lg text-gray-200 max-w-2xl">
            Understand the 4-day ISSB selection system across Psychological
            Assessment, GTO Leadership Tasks, and Deputy President Interview.
          </p>
        </div>
      </section>

      <Section variant="white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border-t-4 border-t-gold">
            <Brain className="h-8 w-8 text-green-700 mb-3" aria-hidden="true" />
            <h2 className="font-heading text-xl font-bold text-green-900">
              Psychologist Assessment
            </h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              Evaluates natural personality, initiative, emotional stability, and
              problem-solving through WAT, TAT, SCT, and Self-Description.
            </p>
          </Card>

          <Card className="p-6 border-t-4 border-t-gold">
            <Compass className="h-8 w-8 text-green-700 mb-3" aria-hidden="true" />
            <h2 className="font-heading text-xl font-bold text-green-900">
              GTO Tasks
            </h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              Tests teamwork, practical intelligence, communication, and physical
              courage through Group Planning, PGT, HGT, Obstacles, and Command Task.
            </p>
          </Card>

          <Card className="p-6 border-t-4 border-t-gold">
            <MessageSquare className="h-8 w-8 text-green-700 mb-3" aria-hidden="true" />
            <h2 className="font-heading text-xl font-bold text-green-900">
              Deputy President Interview
            </h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              One-on-one interview assessing honesty, self-awareness, general
              knowledge, current affairs, and officer-like qualities.
            </p>
          </Card>
        </div>
      </Section>

      <Section variant="soft">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-green-900 mb-6">
          4-Day ISSB Schedule Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ISSB_DAYS.map((item) => (
            <Card key={item.day} className="p-6">
              <Badge variant="green" className="mb-2">
                {item.day}
              </Badge>
              <h3 className="font-heading text-xl font-bold text-green-900 mb-3">
                {item.title}
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {item.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-green-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-green-900 text-white p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <ShieldCheck className="h-8 w-8 text-gold-light shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h3 className="font-heading text-2xl font-bold">
                Join ISSB Coaching at MJ Forces Academy Karak
              </h3>
              <p className="text-sm text-gray-200 mt-1 max-w-xl">
                Get mock WAT/TAT practice, GTO outdoor drills, and mock interviews
                guided by experienced instructors.
              </p>
            </div>
          </div>
          <Button href="/contact" variant="primary" className="shrink-0">
            Book Counseling
          </Button>
        </div>
      </Section>
    </>
  );
}

