import { ArrowRight } from "lucide-react";

// Removed the decorative background "$" — it read as cheap on a premium page.

const factors = [
  "Property square footage",
  "Age and overall condition",
  "Location within service area",
  "Specialty inspections added",
];

const included = [
  { item: "Thermal imaging scan",   note: "Every standard inspection" },
  { item: "Digital photo report",   note: "High-resolution images"    },
  { item: "Report delivery",        note: "Within 24 hours"           },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 lg:py-40 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-start">

          {/* Left: narrative */}
          <div>
            <p className="eyebrow text-[0.62rem] tracking-[0.24em] uppercase text-warm-gray font-semibold mb-5">
              Transparent Pricing
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.1] text-navy mb-6">
              Honest Pricing.
              <br />
              <span className="italic">No Surprises.</span>
            </h2>
            <p className="text-ink/50 text-[0.9375rem] font-light leading-[1.75] mb-10 max-w-[400px]">
              Every inspection is priced on the property&rsquo;s size, age, location,
              and condition. Call for an exact quote — no commitment required.
            </p>

            {/* Factors */}
            <div className="mb-11">
              <p className="text-[0.6rem] tracking-[0.2em] uppercase font-semibold text-navy mb-4">
                What affects your price
              </p>
              <ul className="flex flex-col gap-2.5">
                {factors.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[0.83rem] text-ink/55 font-light">
                    <div className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <a href="tel:2566300068" className="btn-gold">
                Request a Quote
                <ArrowRight size={12} strokeWidth={2} />
              </a>
              <a
                href="mailto:northalabama_inspections@yahoo.com"
                className="text-cta text-navy/60 hover:text-navy self-center transition-colors"
              >
                Send an Email
                <ArrowRight size={12} strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Right: price card — clean, no decorative elements */}
          <div>
            <div className="bg-white border border-parchment p-10 lg:p-12">

              <p className="text-[0.58rem] tracking-[0.22em] uppercase text-warm-gray font-medium mb-6">
                Typical Range
              </p>

              {/* Price display */}
              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-heading text-[3.75rem] lg:text-[4.5rem] font-normal text-navy leading-none">
                  $225
                </span>
                <span className="font-heading text-2xl text-warm-gray font-normal">—</span>
                <span className="font-heading text-[3.75rem] lg:text-[4.5rem] font-normal text-navy leading-none">
                  $500
                </span>
              </div>

              <p className="text-[0.72rem] text-warm-gray font-light mb-9">
                Based on property size, location &amp; condition
              </p>

              {/* Included items */}
              <div className="border-t border-parchment pt-7 flex flex-col gap-4">
                {included.map(({ item, note }) => (
                  <div key={item} className="flex items-center justify-between">
                    <span className="text-[0.82rem] text-ink/50 font-light">{item}</span>
                    <span className="text-[0.65rem] tracking-[0.1em] font-semibold text-gold uppercase ml-4">
                      {note}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-[0.72rem] text-warm-gray font-light leading-relaxed">
              Specialty inspections (drone roof, mold, septic, sewer scope, well-water, radon, etc.)
              are quoted separately. Mold and well-water results typically take 2 business days.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
