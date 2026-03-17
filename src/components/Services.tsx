import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Standard Home Inspection",
    description:
      "Every system in the home — roof to foundation — with thermal imaging included at no extra cost. Covers electrical, plumbing, HVAC, structure, appliances, and more.",
  },
  {
    title: "Drone Roof Inspection",
    description:
      "FAA-compliant aerial imaging for complete roof coverage. High-definition photography of areas no ladder can safely reach, with full documentation of findings.",
  },
  {
    title: "Thermal Infrared Imaging",
    description:
      "Non-invasive technology that reveals hidden moisture, electrical hotspots, and insulation gaps. Included in every standard inspection — not an add-on.",
  },
  {
    title: "Mold & Air Quality Testing",
    description:
      "Laboratory-grade air sampling and mold identification for buyers, sellers, and property managers. Lab results typically returned within 2 business days.",
  },
  {
    title: "New Construction Inspections",
    description:
      "Phase inspections at pre-foundation, pre-drywall, and pre-closing — plus 10th-month builder's warranty reviews before the repair deadline closes.",
  },
  {
    title: "Foundation & Structural",
    description:
      "Detailed assessment of crawl space, basement, and structural components — the systems that affect everything above them. Cracks, shifts, and moisture all documented.",
  },
  {
    title: "Septic, Sewer & Well Testing",
    description:
      "Camera-based sewer scope, septic system evaluation, and VA/FHA-compliant well-water lab testing. Essential for any property on private utilities. Lab results in 2 business days.",
  },
  {
    title: "Commercial Inspections",
    description:
      "Full property assessments for office, retail, industrial, and mixed-use buildings. Covers all major systems from roof to foundation for investors and buyers alike.",
  },
];

export default function Services({ limit, hideHeader }: { limit?: number; hideHeader?: boolean }) {
  const displayed = limit ? services.slice(0, limit) : services;
  return (
    <section id="services" className="py-28 lg:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header — hidden when PageHero already provides context */}
        {!hideHeader && (
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 lg:mb-20">
            <div className="max-w-xl">
              <p className="eyebrow text-[0.62rem] tracking-[0.24em] uppercase text-warm-gray font-semibold mb-5">
                What We Inspect
              </p>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-tight text-navy">
                Comprehensive Coverage,
                <br />
                <span className="italic">Every Time.</span>
              </h2>
            </div>
            <p className="text-ink/50 text-sm font-light leading-relaxed max-w-xs lg:text-right pb-1">
              Every inspection — standard or specialty — performed to the same standard of care.
            </p>
          </div>
        )}

        {/*
         * SERVICE CARD GRID — no imagery needed; purely typographic.
         * Optional visual accent: a narrow row of 3 small detail photos above
         * this grid (thermal camera readout, report screenshot, roof close-up).
         */}
        <div className="border-t border-l border-parchment grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {displayed.map((s, i) => (
            <div
              key={s.title}
              className="service-card border-r border-b border-parchment"
            >
              {/* Index */}
              <p className="text-[0.52rem] tracking-[0.24em] uppercase text-warm-gray/60 font-medium mb-4">
                {String(i + 1).padStart(2, "0")}
              </p>

              {/* Title — Playfair Display for editorial weight */}
              <h3 className="font-heading text-[1.05rem] font-normal text-navy leading-snug mb-4">
                {s.title}
              </h3>

              {/* Divider */}
              <div className="h-px bg-parchment mb-4" />

              {/* Description */}
              <p className="text-[0.8rem] text-ink/52 font-light leading-[1.65]">
                {s.description}
              </p>
            </div>
          ))}
        </div>

        {/* Footer link */}
        <div className="mt-9 flex items-center gap-3">
          <div className="h-px w-8 bg-gold flex-shrink-0" />
          {limit ? (
            <Link
              href="/services"
              className="text-cta text-navy hover:text-gold transition-colors"
            >
              View all 40+ inspection types
              <ArrowRight size={12} strokeWidth={2} />
            </Link>
          ) : (
            <Link
              href="/contact"
              className="text-cta text-navy hover:text-gold transition-colors"
            >
              Schedule an inspection
              <ArrowRight size={12} strokeWidth={2} />
            </Link>
          )}
        </div>

      </div>
    </section>
  );
}
