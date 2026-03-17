import Image from "next/image";
import { Check } from "lucide-react";

const differentiators = [
  {
    title: "Licensed & Insured",
    body: "Alabama State License #HI-4284. Every inspection meets or exceeds Alabama's Standards of Practice.",
  },
  {
    title: "Thermal Imaging Included",
    body: "Every standard inspection includes a thermal infrared scan — revealing moisture, electrical issues, and insulation gaps no visual inspection can catch.",
  },
  {
    title: "You're Welcome On-Site",
    body: "Clients are encouraged to attend. Walking the home with Billy is an education — findings are explained as they're discovered, not just summarized after the fact.",
  },
  {
    title: "Plain-Language Reports",
    body: "Written in clear, direct terms — not technical jargon. Digital report with high-resolution photographs, delivered within 24 hours.",
  },
];

export default function WhyBilly() {
  return (
    <section id="about" className="py-28 lg:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">

          {/* Left: content */}
          <div>
            <p className="eyebrow text-[0.62rem] tracking-[0.24em] uppercase text-warm-gray font-semibold mb-5">
              Why Choose Us
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.1] text-navy mb-6">
              One Inspector.
              <br />
              <span className="italic">Full Accountability.</span>
            </h2>
            <p className="text-ink/50 text-[0.9375rem] font-light leading-[1.75] mb-12 max-w-[420px]">
              You work directly with Billy McKee — not a franchise dispatcher,
              not a call center. The same person who shows up is the same person
              who signs the report.
            </p>

            {/* Differentiators */}
            <ul className="flex flex-col gap-6 mb-12">
              {differentiators.map((d) => (
                <li key={d.title} className="flex gap-4">
                  <div className="flex-shrink-0 mt-0.5 w-[18px] h-[18px] bg-gold flex items-center justify-center">
                    <Check size={10} className="text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-[0.82rem] font-semibold text-navy mb-1 tracking-tight">
                      {d.title}
                    </p>
                    <p className="text-[0.78rem] text-ink/50 font-light leading-[1.65]">
                      {d.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* License tag */}
            <div className="inline-flex items-center gap-3.5 border border-parchment bg-offwhite px-5 py-3.5">
              <div className="w-[2px] h-7 bg-gold flex-shrink-0" />
              <div>
                <p className="text-[0.54rem] tracking-[0.2em] uppercase text-warm-gray font-medium">
                  State of Alabama
                </p>
                <p className="text-[0.78rem] font-semibold text-navy mt-0.5">
                  Home Inspector License #HI-4284
                </p>
              </div>
            </div>

            {/*
             * REAL CLIENT TESTIMONIALS (from northalabamainspections.com)
             * These are verified quotes from actual clients on the live site.
             * Optionally display 1–2 below the license tag as social proof.
             *
             * "He checks EVERYTHING in the home you are hoping to buy."
             *   — Rachel Holcomb
             *
             * "The reports are incredibly detailed and efficient."
             *   — Kari Owens
             *
             * "He was professional and thorough each time and we could not have
             *  asked for a better professional report."
             *   — Ann Morland
             *
             * To activate, uncomment the block below:
             */}
            {/* <blockquote className="mt-8 pt-7 border-t border-parchment max-w-[360px]">
              <p className="text-[0.88rem] text-ink/60 font-light leading-[1.7] italic mb-3">
                &ldquo;He checks EVERYTHING in the home you are hoping to buy.&rdquo;
              </p>
              <cite className="text-[0.58rem] tracking-[0.18em] uppercase text-warm-gray not-italic">
                — Rachel Holcomb
              </cite>
            </blockquote> */}
          </div>

          {/* Right: photo placeholder */}
          <div className="relative lg:pl-4">
            {/* Inspector photo */}
            <div className="relative aspect-[4/5] bg-[#d8d4cf] overflow-hidden">
              <Image
                fill
                src="/images/inspector.jpg"
                alt="Billy McKee inspecting a home on-site"
                className="object-cover object-top"
              />
              {/* Gold bottom strip */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold" />
            </div>

            {/* Floating name card
                Positioned inside the photo so it doesn't cause overflow on mobile.
            */}
            <div className="absolute bottom-6 left-0 bg-navy px-5 py-4 shadow-lg">
              <p className="text-[0.54rem] text-white/45 tracking-[0.18em] uppercase mb-1">
                Inspector
              </p>
              <p className="font-heading text-[1.15rem] text-white font-normal italic leading-none">
                Billy McKee
              </p>
              <p className="text-[0.54rem] text-gold tracking-[0.14em] uppercase mt-1.5">
                Henagar, Alabama
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
