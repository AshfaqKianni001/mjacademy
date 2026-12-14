import type { Metadata } from "next";
import { ForceListingPage } from "@/components/courses/ForceListingPage";

export const metadata: Metadata = {
  title: "Join Pakistan Air Force — GDP, Airman, FMA & Free Test Series",
  description:
    "Prepare for PAF General Duty Pilot (GDP), PAF Officer PC, SPSSC, PAF Airman, FMA, and Civilian posts with MJ Forces Academy.",
};

export default function JoinPafPage() {
  return <ForceListingPage force="paf" />;
}

