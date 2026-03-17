import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">

      {/* Hero background photo */}
      <div className="absolute inset-0 bg-[#111d2e]">
        <Image
          fill
          src="/images/hero-bg.jpg"
          alt="North Alabama home exterior"
          className="object-cover object-center opacity-35"
          priority
        />
      </div>

      {/* Photo overlay — retain when real image is placed */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy/91 via-navy/83 to-[#091523]/96" />

      {/* Left gold rule */}
      <div className="absolute left-0 top-[24%] bottom-[24%] w-[2px] bg-gold hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-[580px]">

          <p className="anim-fade-up anim-d1 text-[0.61rem] tracking-[0.28em] uppercase font-semibold text-gold mb-9">
            Home Inspection &nbsp;·&nbsp; North Alabama
          </p>

          <h1 className="anim-fade-up anim-d2 font-heading font-normal leading-[1.04] text-white mb-8
                         text-[3.25rem] sm:text-[4rem] lg:text-[4.75rem] xl:text-[5.25rem]">
            Know What You&rsquo;re{" "}
            <span className="italic text-gold/82">Buying</span>
            <br />
            Before You Buy It.
          </h1>

          <p className="anim-fade-up anim-d3 text-white/50 text-[1.0625rem] font-light leading-[1.8] max-w-[420px] mb-12">
            One licensed inspector across five North Alabama counties.
            <br className="hidden sm:block" />
            Thorough reports delivered within 24 hours.
          </p>

          <div className="anim-fade-up anim-d4 flex flex-col sm:flex-row gap-3.5">
            <a href="#schedule" className="btn-gold">
              Schedule an Inspection
              <ArrowRight size={13} strokeWidth={2} />
            </a>
            <a href="tel:2566300068" className="btn-ghost-white">
              <Phone size={12} strokeWidth={1.75} />
              256-630-0068
            </a>
          </div>

        </div>
      </div>

      {/* Subtle scroll indicator */}
      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-2.5 opacity-40">
        <div className="w-px h-9 bg-white/40" />
        <span className="text-[0.52rem] tracking-[0.28em] uppercase text-white/70">Scroll</span>
      </div>
    </section>
  );
}
