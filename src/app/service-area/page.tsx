import type { Metadata } from "next";
import Coverage from "@/components/Coverage";
import FinalCTA from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "Service Area | North Alabama Inspection Services, LLC",
  description:
    "Home inspections across DeKalb, Jackson, Marshall, Cherokee, and Madison counties in North Alabama. Based in Henagar, AL. Licensed inspector Billy McKee.",
};

export default function ServiceAreaPage() {
  return (
    <main>
      <Coverage />
      <FinalCTA />
    </main>
  );
}
