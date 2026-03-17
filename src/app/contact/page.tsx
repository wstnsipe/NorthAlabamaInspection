import type { Metadata } from "next";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import FinalCTA from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "Schedule an Inspection | North Alabama Inspection Services, LLC",
  description:
    "Schedule a home inspection with Billy McKee. Call or text 256-630-0068. Serving DeKalb, Jackson, Marshall, Cherokee, and Madison counties. AL License #HI-4284.",
};

const contactItems = [
  {
    icon: Phone,
    label: "Phone / Text",
    value: "256-630-0068",
    href: "tel:2566300068",
  },
  {
    icon: Mail,
    label: "Email",
    value: "northalabama_inspections@yahoo.com",
    href: "mailto:northalabama_inspections@yahoo.com",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: "Henagar, Alabama",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Schedule"
        heading={
          <>
            Start With a
            <br />
            <span className="italic">Phone Call.</span>
          </>
        }
        subtext="Reach Billy McKee directly. Same-day confirmation. Five-county coverage across North Alabama."
      />

      {/* Contact block */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
            {contactItems.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="border border-parchment bg-offwhite p-8 lg:p-10 flex flex-col gap-3"
              >
                <Icon size={16} className="text-gold" strokeWidth={1.5} />
                <p className="text-[0.55rem] tracking-[0.2em] uppercase text-warm-gray font-medium">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    className="font-heading text-[1.25rem] text-navy hover:text-gold transition-colors leading-snug"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="font-heading text-[1.25rem] text-navy leading-snug">
                    {value}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Quick note */}
          <div className="mt-12 pt-10 border-t border-parchment flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-[2px] h-10 bg-gold flex-shrink-0" />
            <p className="text-[0.83rem] text-ink/50 font-light leading-[1.7] max-w-lg">
              Billy confirms same-day. You're welcome — and encouraged — to attend the inspection.
              Findings are explained as they're discovered, not just summarized in the report.
            </p>
            <a
              href="tel:2566300068"
              className="btn-gold ml-auto flex-shrink-0"
            >
              Call Now
              <ArrowRight size={12} strokeWidth={2} />
            </a>
          </div>
        </div>
      </section>

      <HowItWorks />
      <Pricing />
      <FinalCTA />
    </main>
  );
}
