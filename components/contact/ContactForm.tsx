"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("PMA Long Course");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const webhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, phone, email, course, message }),
        });
        if (!res.ok) throw new Error("Submission failed");
        setStatus("success");
        setFeedback("Thank you! Your inquiry has been sent.");
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
        return;
      } catch {
        setStatus("error");
        setFeedback("Could not send via form endpoint. Please message us on WhatsApp.");
        return;
      }
    }

    // Static GitHub Pages fallback: open pre-filled WhatsApp message
    const text = [
      `Assalam-o-Alaikum MJ Forces Academy,`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Course: ${course}`,
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setStatus("success");
    setFeedback("Opening WhatsApp with your message so our team in Karak can reply directly.");
  };

  return (
    <Card className="p-6 md:p-8">
      <h2 className="font-heading text-2xl font-bold text-green-900 mb-2">
        Send Us a Message
      </h2>
      <p className="text-sm text-gray-600 mb-6">
        Ask about physical classes in Karak, online test series, or ISSB
        guidance.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-gray-800 mb-1"
            >
              Full Name *
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Muhammad Usman"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
            />
          </div>
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-gray-800 mb-1"
            >
              Phone / WhatsApp *
            </label>
            <input
              id="contact-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+92 3XX XXXXXXX"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-gray-800 mb-1"
            >
              Email (Optional)
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
            />
          </div>
          <div>
            <label
              htmlFor="contact-course"
              className="block text-sm font-semibold text-gray-800 mb-1"
            >
              Course Interest
            </label>
            <select
              id="contact-course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm bg-white focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
            >
              <option>PMA Long Course</option>
              <option>Lady Cadet Course (LCC)</option>
              <option>AFNS / AMC</option>
              <option>Soldier / Clerk</option>
              <option>PN Cadet / Navy Sailor</option>
              <option>PAF GDP / Airman</option>
              <option>ISSB Preparation</option>
              <option>Cadet Colleges</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-gray-800 mb-1"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your question or preferred batch timing..."
            className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
          />
        </div>

        {status === "success" && (
          <div className="rounded-xl bg-green-50 border border-green-700/20 p-3.5 text-sm text-green-900 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-700 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        {status === "error" && (
          <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-800 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-red-600 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          disabled={status === "submitting"}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{status === "submitting" ? "Sending..." : "Send via WhatsApp"}</span>
        </Button>
      </form>
    </Card>
  );
}
