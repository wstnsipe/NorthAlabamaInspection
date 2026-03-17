import { ArrowRight } from "lucide-react";

// Removed the "Inspect" background watermark — it was distracting, not premium.
// Phone number is the visual anchor. Layout is centered, restrained.

export default function FinalCTA() {
  return (
    <section
      id="schedule"
      className="relative py-28 lg:py-40 bg-navy"
    >
      {/* Left gold accent */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gold" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mx-auto text-center">

          <p className="text-[0.61rem] tracking-[0.28em] uppercase text-gold font-semibold mb-7">
            Get Started
          </p>

          <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] text-white mb-6">
            Start With a Phone Call.
          </h2>

          <p className="text-white/45 text-[0.9375rem] font-light leading-[1.75] mb-12 max-w-sm mx-auto">
            Reach Billy McKee directly. Same-day confirmation.
            <br />
            Five-county coverage across North Alabama.
          </p>

          {/* Phone — the primary action */}
          <a
            href="tel:2566300068"
            className="group inline-block mb-11"
          >
            <p className="font-heading text-[2.75rem] sm:text-[3.25rem] lg:text-[3.75rem] font-normal text-white leading-none group-hover:text-gold transition-colors duration-200">
              256-630-0068
            </p>
            <div className="mt-2 h-px w-full bg-white/15 group-hover:bg-gold/50 transition-colors" />
          </a>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:2566300068" className="btn-gold justify-center">
              Call or Text Now
              <ArrowRight size={13} strokeWidth={2} />
            </a>
            <a
              href="mailto:northalabama_inspections@yahoo.com"
              className="btn-ghost-white justify-center"
            >
              Send an Email
            </a>
          </div>

          {/* Fine print */}
          <p className="mt-12 text-[0.58rem] text-white/22 tracking-[0.16em] uppercase">
            North Alabama Inspection Services, LLC &nbsp;·&nbsp; Henagar, AL &nbsp;·&nbsp; License #HI-4284
          </p>

        </div>
      </div>
    </section>
  );
}
