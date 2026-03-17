import { MapPin } from "lucide-react";

const counties = [
  { name: "DeKalb County",   note: "Ft. Payne, Rainsville, Henagar"               },
  { name: "Jackson County",  note: "Scottsboro, Stevenson, Bridgeport"             },
  { name: "Marshall County", note: "Albertville, Guntersville, Arab"               },
  { name: "Cherokee County", note: "Centre, Cedar Bluff, Leesburg"                 },
  { name: "Madison County",  note: "Huntsville, Madison, Owens Cross Roads"        },
];

export default function Coverage() {
  return (
    <section id="coverage" className="py-28 lg:py-40 bg-navy">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28">

          {/* Left */}
          <div className="flex flex-col justify-center">
            <p className="eyebrow text-[0.62rem] tracking-[0.24em] uppercase text-gold font-semibold mb-5">
              Service Area
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] text-white mb-7">
              Five Counties
              <br />
              <span className="italic text-white/65">Across North Alabama.</span>
            </h2>
            <p className="text-white/42 text-[0.9rem] font-light leading-[1.75] max-w-[320px] mb-10">
              From the mountain counties of DeKalb and Jackson to the Tennessee
              Valley in Madison — serving North Alabama families directly.
            </p>

            <div className="flex items-center gap-3">
              <MapPin size={14} className="text-gold flex-shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-[0.58rem] tracking-[0.18em] uppercase text-white/30 mb-0.5">
                  Based in
                </p>
                <p className="text-[0.82rem] text-white/60 font-medium">
                  Henagar, Alabama
                </p>
              </div>
            </div>
          </div>

          {/* Right: county list */}
          <div className="flex flex-col justify-center">
            {/*
             * OPTIONAL MAP VISUAL — file: /public/images/coverage-map.svg
             * Options:
             *   A. Commission a simple SVG outline of north Alabama with the 5
             *      counties filled in gold (#C8922A) on a dark navy base. County
             *      names labeled in white. Minimal — no roads, no topography.
             *   B. A landscape photo of the North Alabama region — Little River
             *      Canyon (DeKalb County) or the Tennessee River valley works well.
             *      Tint with a navy overlay to match the section background.
             * The county list below serves as both fallback and label data.
             */}
            <div className="divide-y divide-white/[0.09]">
              {counties.map((county) => (
                <div
                  key={county.name}
                  className="flex items-center justify-between py-[1.1rem] group"
                >
                  <div>
                    <p className="text-[0.88rem] font-medium text-white group-hover:text-gold transition-colors duration-200">
                      {county.name}
                    </p>
                    <p className="text-[0.72rem] text-white/30 font-light mt-0.5">
                      {county.note}
                    </p>
                  </div>
                  <div className="w-5 h-px bg-white/18 group-hover:w-8 group-hover:bg-gold transition-all duration-250" />
                </div>
              ))}
            </div>

            <div className="mt-8 pt-7 border-t border-white/[0.09]">
              <p className="text-[0.6rem] text-white/30 tracking-[0.16em] uppercase mb-1.5">
                Not sure if we cover your area?
              </p>
              <a
                href="tel:2566300068"
                className="text-[0.82rem] text-gold hover:text-white transition-colors font-medium"
              >
                Call 256-630-0068 to confirm &rarr;
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
