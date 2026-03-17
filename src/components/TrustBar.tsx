// Pure typography — no icon boxes. More refined than the icon-grid approach.

const items = [
  { label: "State Licensed",    value: "AL License #HI-4284"         },
  { label: "Inspection Types",  value: "40+ Inspection Types"         },
  { label: "Report Delivery",   value: "Within 24 Hours"              },
  { label: "Drone Roof",        value: "FAA-Compliant Aerial Imaging" },
];

export default function TrustBar() {
  return (
    <section className="bg-navy border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/[0.09]">
          {items.map(({ label, value }) => (
            <div key={label} className="py-7 px-5 lg:px-7 first:pl-0 last:pr-0">
              <p className="text-[0.55rem] tracking-[0.22em] uppercase text-white/32 font-medium mb-1.5">
                {label}
              </p>
              <p className="text-[0.8rem] text-white font-medium leading-snug">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
