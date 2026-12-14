import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Award, MapPin, ShieldCheck, Users } from "lucide-react";
import { withBasePath } from "@/lib/assetPath";
import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "About MJ Forces Academy — Karak, KP",
  description:
    "Learn about MJ Forces Academy in Karak, Khyber Pakhtunkhwa — our mission, disciplined coaching approach, and free online resources.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-green-900 text-white py-12 md:py-16 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About Academy" }]} light />
          <Badge variant="gold" className="mb-3">
            Karak, Khyber Pakhtunkhwa
          </Badge>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold">
            About MJ Forces Academy
          </h1>
          <p className="mt-3 text-base md:text-lg text-gray-200 max-w-2xl">
            Empowering dedicated youth from Karak and across Pakistan to prepare
            with discipline, clarity, and confidence for the Pakistan Armed
            Forces.
          </p>
        </div>
      </section>

      <Section variant="soft">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Card className="p-6 md:p-8">
              <h2 className="font-heading text-2xl font-bold text-green-900 mb-3">
                Our Mission & Approach
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                MJ Forces Academy was founded in Karak, Khyber Pakhtunkhwa to
                bridge the gap between talented students and the rigorous
                selection standards of the Pakistan Army, Pakistan Navy, and
                Pakistan Air Force.
              </p>
              <p className="text-gray-700 leading-relaxed mb-5">
                Through structured classroom guidance, physical training
                awareness, and our 100% free online MCQ test series, we help
                candidates build speed, accuracy, and officer-like confidence.
              </p>

              {/* Urdu Welcome Block */}
              <div className="rounded-xl bg-green-50 border border-green-700/20 p-4 text-right">
                <p className="urdu-text text-lg text-green-900 font-bold">
                  ایم جے فورسز اکیڈمی کرک — پاک فوج، نیوی اور پی اے ایف کے ابتدائی ٹیسٹ اور آئی ایس ایس بی کی معیاری تیاری کا قابلِ اعتماد مرکز۔
                </p>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/40 shadow-card">
              <Image
                src={withBasePath("/images/army/ParadeSquad.jpg")}
                alt="MJ Forces Academy preparation spirit"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <ShieldCheck className="h-7 w-7 text-gold mb-3" aria-hidden="true" />
            <h3 className="font-heading text-xl font-bold text-green-900">
              Disciplined Curriculum
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Focused coverage of Verbal, Non-Verbal, Academic subjects, and
              interview communication.
            </p>
          </Card>
          <Card className="p-6">
            <Users className="h-7 w-7 text-gold mb-3" aria-hidden="true" />
            <h3 className="font-heading text-xl font-bold text-green-900">
              Accessible to All
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Free online practice tests and study notes so students in remote
              districts can prepare equally.
            </p>
          </Card>
          <Card className="p-6">
            <Award className="h-7 w-7 text-gold mb-3" aria-hidden="true" />
            <h3 className="font-heading text-xl font-bold text-green-900">
              Karak Campus & Online
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Located in {siteConfig.location} with WhatsApp & YouTube support
              nationwide.
            </p>
          </Card>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-green-900 text-white p-6">
          <div className="flex items-center gap-3">
            <MapPin className="h-6 w-6 text-gold-light shrink-0" aria-hidden="true" />
            <span className="text-sm sm:text-base">
              Visit or message us at <strong>{siteConfig.location}</strong> ({siteConfig.phone})
            </span>
          </div>
          <Button href="/contact" variant="primary" size="sm">
            Get in Touch
          </Button>
        </div>
      </Section>
    </>
  );
}

