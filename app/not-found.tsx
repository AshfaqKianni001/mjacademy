import React from "react";
import { ShieldAlert } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section variant="soft" className="py-20">
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-900 text-gold-light shadow-card">
          <ShieldAlert className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="text-sm font-bold uppercase tracking-widest text-green-700 mb-2">
          Error 404
        </p>
        <h1 className="font-heading text-4xl font-bold text-green-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          The page or course route you requested could not be found. Explore our
          forces preparation hubs or start a free online practice test.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="secondary">
            Back to Home
          </Button>
          <Button href="/join-army" variant="outline">
            Explore Courses
          </Button>
        </div>
      </div>
    </Section>
  );
}

