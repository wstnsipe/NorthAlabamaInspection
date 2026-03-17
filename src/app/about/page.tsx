import type { Metadata } from "next";
import WhyBilly from "@/components/WhyBilly";
import FinalCTA from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "About Billy McKee | North Alabama Inspection Services, LLC",
  description:
    "Billy McKee is a licensed Alabama home inspector serving five counties in North Alabama. AL License #HI-4284. Thorough, plain-language reports with thermal imaging included.",
};

const testimonials = [
  {
    quote: "He checks EVERYTHING in the home you are hoping to buy.",
    author: "Rachel Holcomb",
  },
  {
    quote: "The reports are incredibly detailed and efficient.",
    author: "Kari Owens",
  },
  {
    quote:
      "He was professional and thorough each time and we could not have asked for a better professional report.",
    author: "Ann Morland",
  },
];

export default function AboutPage() {
  return (
    <main>
      <WhyBilly />

      {/* Testimonials */}
      <section className="py-24 lg:py-32 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mx-auto">
            <p className="eyebrow text-[0.62rem] tracking-[0.24em] uppercase text-warm-gray font-semibold mb-12">
              From Clients
            </p>
            <div className="flex flex-col">
              {testimonials.map((t, i) => (
                <blockquote
                  key={i}
                  className="border-t border-parchment py-9 first:border-t-0"
                >
                  <p className="font-heading text-[1.35rem] md:text-[1.6rem] font-normal text-navy leading-[1.45] italic mb-5">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <cite className="text-[0.6rem] tracking-[0.2em] uppercase text-warm-gray not-italic font-medium">
                    — {t.author}
                  </cite>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
