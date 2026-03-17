import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import FinalCTA from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "Inspection Services | North Alabama Inspection Services, LLC",
  description:
    "40+ inspection types including standard home, drone roof, thermal imaging, mold testing, new construction phase inspections, septic/sewer/well, and commercial. AL License #HI-4284.",
};

const specialty = [
  "Radon Testing",
  "Pool & Spa Inspection",
  "Pool Leak Detection",
  "Four-Point Inspection",
  "Wind Mitigation Inspection",
  "HUD / FHA Inspection",
  "VA Loan Inspection",
  "Insurance Inspection",
  "Energy Audit",
  "Termite / WDO Inspection",
  "Builder's Warranty Review",
  "Pre-Listing Inspection",
  "Pre-Purchase Inspection",
  "Crawl Space Evaluation",
  "Attic Inspection",
  "Electrical Panel Inspection",
  "HVAC Inspection",
  "Plumbing Inspection",
  "Roof Inspection",
  "Chimney & Fireplace Inspection",
];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="What We Inspect"
        heading={
          <>
            Comprehensive Coverage,
            <br />
            <span className="italic">Every Time.</span>
          </>
        }
        subtext="Over 40 inspection types, performed by a single licensed inspector. Every visit — standard or specialty — delivered to the same standard of care."
      />

      {/* Core services grid */}
      <Services hideHeader />

      {/* Specialty services list */}
      <section className="py-24 lg:py-32 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 lg:gap-28">

            {/* Left */}
            <div className="lg:sticky lg:top-32 lg:self-start">
              <p className="eyebrow text-[0.62rem] tracking-[0.24em] uppercase text-warm-gray font-semibold mb-5">
                Full Inspection Menu
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-normal leading-snug text-navy mb-5">
                40+ Specialty
                <br />
                <span className="italic">Inspections Available.</span>
              </h2>
              <p className="text-ink/50 text-sm font-light leading-relaxed mb-8 max-w-xs">
                Any combination of specialty services can be added to a standard
                inspection — scheduled together for a single site visit.
              </p>
              <Link href="/contact" className="btn-gold">
                Get a Quote
                <ArrowRight size={12} strokeWidth={2} />
              </Link>
            </div>

            {/* Right: two-column list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-parchment pt-2">
              {specialty.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 py-3.5 border-b border-parchment"
                >
                  <div className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                  <span className="text-[0.83rem] text-ink/65 font-light">{item}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
