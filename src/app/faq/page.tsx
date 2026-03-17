import type { Metadata } from "next";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "FAQ | North Alabama Inspection Services, LLC",
  description:
    "Common questions about home inspections in North Alabama — scheduling, cost, what's covered, how long it takes, and more. Licensed inspector Billy McKee.",
};

export default function FAQPage() {
  return (
    <main>
      <FAQ />
      <FinalCTA />
    </main>
  );
}
