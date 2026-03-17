interface PageHeroProps {
  eyebrow: string;
  heading: React.ReactNode;
  subtext?: string;
}

export default function PageHero({ eyebrow, heading, subtext }: PageHeroProps) {
  return (
    <section className="relative bg-navy pt-36 lg:pt-44 pb-20 lg:pb-28 overflow-hidden">
      {/* Left gold accent rule */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gold" />

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.018] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <p className="eyebrow text-[0.61rem] tracking-[0.28em] uppercase text-gold font-semibold mb-7">
          {eyebrow}
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-normal leading-[1.06] text-white mb-6 max-w-3xl">
          {heading}
        </h1>
        {subtext && (
          <p className="text-white/50 text-[0.9375rem] font-light leading-[1.8] max-w-lg">
            {subtext}
          </p>
        )}
      </div>
    </section>
  );
}
