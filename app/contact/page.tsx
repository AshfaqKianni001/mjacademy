import React from "react";
import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact MJ Forces Academy — Karak, KP",
  description:
    "Contact MJ Forces Academy in Karak, Khyber Pakhtunkhwa via WhatsApp, phone, email, or our online inquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-green-900 text-white py-12 md:py-16 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact" }]} light />
          <Badge variant="gold" className="mb-3">
            Get In Touch
          </Badge>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold">
            Contact MJ Forces Academy
          </h1>
          <p className="mt-3 text-base md:text-lg text-gray-200 max-w-2xl">
            Have questions about admissions in Karak or our free online test
            series? Reach out directly.
          </p>
        </div>
      </section>

      <Section variant="soft">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-green-900 mb-4">
                Direct Contact Details
              </h2>
              <ul className="space-y-4 text-sm text-gray-700">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-gray-900">Academy Location</p>
                    <p>{siteConfig.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-gray-900">Phone / WhatsApp</p>
                    <a
                      href={siteConfig.phoneHref}
                      className="text-green-700 font-medium hover:underline"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-green-700 font-medium hover:underline break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-gray-900">WhatsApp Channel</p>
                    <a
                      href={siteConfig.whatsappChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-700 font-medium hover:underline"
                    >
                      Message on WhatsApp →
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Youtube className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-gray-900">YouTube Lectures</p>
                    <a
                      href={siteConfig.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-700 font-medium hover:underline"
                    >
                      @MuhammadJehanzeb-ng9zf →
                    </a>
                  </div>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}

