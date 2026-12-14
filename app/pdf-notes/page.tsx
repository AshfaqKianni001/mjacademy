import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import { PDF_NOTES } from "@/data/home";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Free PDF Notes & Study Guides",
  description:
    "Access structured study notes for Verbal Intelligence, Non-Verbal Intelligence, Pakistan Studies, Islamiat, English, and ISSB.",
};

export default function PdfNotesPage() {
  return (
    <>
      <section className="bg-green-900 text-white py-12 md:py-16 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "PDF Notes" }]} light />
          <Badge variant="gold" className="mb-3">
            Free Study Material
          </Badge>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold">
            Study Notes & Practice Guides
          </h1>
          <p className="mt-3 text-base md:text-lg text-gray-200 max-w-2xl">
            Concise topic summaries paired with online timed MCQ practice to
            speed up your revision.
          </p>
        </div>
      </section>

      <Section variant="soft">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PDF_NOTES.map((note) => (
            <Card key={note.title} hover className="p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <Badge variant="green">{note.category}</Badge>
                <span className="text-xs font-medium text-gray-500">
                  {note.pages}
                </span>
              </div>
              <div className="flex items-start gap-3 mb-2">
                <FileText className="h-6 w-6 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-green-900">
                  {note.title}
                </h2>
              </div>
              <p className="text-sm text-gray-600 flex-1 leading-relaxed">
                {note.description}
              </p>
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                <Link
                  href={note.practiceHref}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-900 hover:text-green-700"
                >
                  <span>Practice Topic Online</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}

