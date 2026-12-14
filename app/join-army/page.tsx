import type { Metadata } from "next";
import { ForceListingPage } from "@/components/courses/ForceListingPage";

export const metadata: Metadata = {
  title: "Join Pakistan Army — Courses, Eligibility & Free Test Series",
  description:
    "Prepare for PMA Long Course, Lady Cadet Course (LCC), AFNS, AMC, DSSC, TCC, ICTO, and Soldier/Clerk entries with MJ Forces Academy.",
};

export default function JoinArmyPage() {
  return <ForceListingPage force="army" />;
}

