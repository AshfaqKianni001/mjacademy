import type { Metadata } from "next";
import { ForceListingPage } from "@/components/courses/ForceListingPage";

export const metadata: Metadata = {
  title: "Join Pakistan Navy — PN Cadet, Sailor, FMT & Free Test Series",
  description:
    "Prepare for PN Cadet, Navy Sailor, FMT, SSC, Marines/SSG(N), and Navy Civilian tests with MJ Forces Academy.",
};

export default function JoinNavyPage() {
  return <ForceListingPage force="navy" />;
}

