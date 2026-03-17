import { ArrowRight } from "lucide-react";

// No container box, no connector arrows — steps sit directly on page background,
// separated by a gold top-border that appears on hover.

const steps = [
  {
    number: "01",
    title: "Schedule",
    description:
      "Call, text, or email. Billy confirms same day and answers any questions before the inspection date.",
    cta: { label: "Call or Text 256-630-0068", href: "tel:2566300068" },
  },
  {
    number: "02",
    title: "Inspect",
    description:
      "Plan for 1.5 to 3 hours on-site. Attendance is encouraged — walking through the home with a licensed inspector is one of the best investments you can make in a property decision.",
    cta: null,
  },
  {
    number: "03",
    title: "Report",
    description:
      "A complete digital report with high-resolution photographs and plain-language findings — delivered within 24 hours.",
    cta: null,
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="py-28 lg:py-40 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-20 lg:mb-24">
          <div>
            <p className="eyebrow text-[0.62rem] tracking-[0.24em] uppercase text-warm-gray font-semibold mb-5">
              The Process
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-tight text-navy">
              Simple. Thorough.{" "}
              <span className="italic">Clear.</span>
            </h2>
          </div>
          <p className="text-ink/45 text-sm font-light leading-relaxed max-w-[280px] lg:text-right pb-1">
            From first contact to final report — three steps.
          </p>
        </div>

        {/* Steps — no background container, no arrows */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 lg:gap-14">
          {steps.map((step) => (
            <div key={step.number} className="process-step">

              <span className="step-num">{step.number}</span>

              <h3 className="font-heading text-[1.6rem] font-normal text-navy mb-4 leading-tight">
                {step.title}
              </h3>

              <p className="text-[0.85rem] text-ink/52 font-light leading-[1.7] mb-5">
                {step.description}
              </p>

              {step.cta && (
                <a
                  href={step.cta.href}
                  className="text-cta text-gold hover:text-gold-dark transition-colors"
                >
                  {step.cta.label}
                  <ArrowRight size={12} strokeWidth={2} />
                </a>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
