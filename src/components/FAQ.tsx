"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "How long does a home inspection take?",
    answer:
      "The average on-site inspection is 1.5 to 3 hours, depending on the size and condition of the property. Larger or older homes with more systems to evaluate will typically take longer. You're welcome to be present for the full inspection.",
  },
  {
    question: "Should I be present during the inspection?",
    answer:
      "Yes — and it's strongly encouraged. Attending the inspection is one of the most valuable things a buyer or seller can do. It gives you a firsthand look at the home's systems, and Billy will walk you through findings as they're discovered, not just after the fact.",
  },
  {
    question: "When will I receive my inspection report?",
    answer:
      "Your complete digital report — with high-resolution photographs and detailed written descriptions of all findings — is delivered within 24 hours of the on-site inspection.",
  },
  {
    question: "What does the standard inspection cover?",
    answer:
      "A standard inspection covers the roof, attic, insulation, ventilation, electrical, plumbing, HVAC, siding, foundation, structure, windows, doors, appliances, and garage. A thermal infrared scan is included in every standard visit. Specialty evaluations — drone roof, mold, septic, sewer scope, well water, and more — can be added at scheduling.",
  },
  {
    question: "Can you inspect new construction homes?",
    answer:
      "Yes. New construction inspections are among the most valuable — and most overlooked. Billy offers phase inspections at pre-foundation, pre-drywall, and pre-closing, as well as 10th-month builder's warranty reviews before the repair window expires.",
  },
  {
    question: "How do I schedule an inspection?",
    answer:
      "The fastest way is a phone call or text to 256-630-0068. You can also email northalabama_inspections@yahoo.com. Billy confirms the same day and is available to answer any questions before the inspection date.",
  },
  {
    question: "How much does an inspection cost?",
    answer:
      "Standard inspections typically range from $225 to $500, depending on the property's size, age, location within the service area, and overall condition. Specialty services — drone roof, mold testing, septic, sewer scope, well-water testing — are priced separately. Call for an exact quote before committing.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "Billy inspects properties in DeKalb, Jackson, Marshall, Cherokee, and Madison counties — covering cities including Fort Payne, Rainsville, Scottsboro, Albertville, Guntersville, Centre, Huntsville, and surrounding communities. Not sure if your property is in the service area? Call 256-630-0068 to confirm.",
  },
  {
    question: "What is thermal infrared imaging and why does it matter?",
    answer:
      "Thermal infrared imaging detects heat differences in building materials — revealing hidden moisture intrusion, active plumbing leaks, electrical hotspots, and insulation gaps that a standard visual inspection cannot find. Every standard inspection includes a thermal scan at no additional charge.",
  },
  {
    question: "Do you offer specialty inspections beyond the standard visit?",
    answer:
      "Yes — over 40 inspection types in total. Common add-ons include drone roof imaging, mold and air quality testing, radon testing, sewer scope, septic evaluation, well-water lab testing, four-point inspections, wind mitigation, termite/WDO, pool inspections, and energy audits. Any combination can be scheduled for a single visit.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="py-28 lg:py-40 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24">

          {/* Left: header (sticky on desktop) */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow text-[0.62rem] tracking-[0.24em] uppercase text-warm-gray font-semibold mb-5">
              Common Questions
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-normal leading-tight text-navy mb-6">
              What to Know
              <br />
              <span className="italic">Before You Book.</span>
            </h2>
            <p className="text-ink/50 text-sm font-light leading-relaxed max-w-xs">
              Answers to the most common questions from buyers, sellers, and
              first-time clients.
            </p>
          </div>

          {/* Right: accordion */}
          <div className="border-t border-parchment">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  className="faq-trigger"
                  onClick={() => toggle(i)}
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="text-sm font-semibold text-navy tracking-tight pr-4">
                    {faq.question}
                  </span>
                  <span className={`faq-icon ${openIndex === i ? "is-open" : ""}`}>
                    <Plus size={16} strokeWidth={2} />
                  </span>
                </button>
                <div
                  id={`faq-answer-${i}`}
                  className={`faq-answer ${openIndex === i ? "is-open" : ""}`}
                  role="region"
                >
                  <p className="text-sm text-ink/55 font-light leading-relaxed max-w-prose">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
