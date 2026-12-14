import React from "react";
import type { Metadata } from "next";
import { BookOpen, CheckCircle2, GraduationCap } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Cadet Colleges Entry Preparation",
  description:
    "Prepare for Class 8 & Class 11 entrance exams of Cadet Colleges across Khyber Pakhtunkhwa and Pakistan.",
};

const COLLEGES = [
  "Cadet College Hasanabdal",
  "Military College Jhelum (Sarai Alamgir)",
  "Military College Murree",
  "Military College Sui",
  "Cadet College Kohat",
  "Cadet College Razmak",
  "Cadet College Spinkai",
  "Cadet College Swat",
  "Cadet College Petaro",
];

const SUBJECTS = [
  {
    name: "English",
    details: "Comprehension, grammar, tenses, essays, letter/application writing, and vocabulary.",
  },
  {
    name: "Mathematics",
    details: "Arithmetic, algebra, geometry, ratios, percentages, and word problems.",
  },
  {
    name: "Urdu & Islamiat",
    details: "Urdu grammar, essays, Tashreeh, Quranic/Seerah basics, and Pak Studies.",
  },
  {
    name: "General Science / Intelligence",
    details: "Core science concepts (for Class 8/11) plus basic verbal & non-verbal reasoning.",
  },
];

export default function CadetCollegesPage() {
  return (
    <>
      <section className="bg-green-900 text-white py-12 md:py-16 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Cadet Colleges" }]} light />
          <Badge variant="gold" className="mb-3">
            Class 8 & Class 11 Admissions
          </Badge>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold">
            Cadet Colleges Preparation
          </h1>
          <p className="mt-3 text-base md:text-lg text-gray-200 max-w-2xl">
            Build a strong foundation early for Pakistan&apos;s top Military and
            Cadet Colleges with structured coaching in Karak, KP.
          </p>
        </div>
      </section>

      <Section variant="soft">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <Card className="p-6 md:p-8">
              <h2 className="font-heading text-2xl font-bold text-green-900 mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-gold" aria-hidden="true" />
                <span>Core Entrance Exam Subjects</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SUBJECTS.map((sub) => (
                  <div
                    key={sub.name}
                    className="rounded-xl bg-surface-soft p-4 border border-green-900/10"
                  >
                    <h3 className="font-heading text-lg font-bold text-green-900">
                      {sub.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">{sub.details}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-gold" aria-hidden="true" />
                <span>Major Cadet & Military Colleges</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-700">
                {COLLEGES.map((col) => (
                  <li key={col} className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-green-700 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{col}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button href="/contact" variant="primary" className="w-full">
                  Inquire for Cadet College Batch
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}

