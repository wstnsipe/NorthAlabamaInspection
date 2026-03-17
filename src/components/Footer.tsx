import Link from "next/link";
import { Phone, Mail, Facebook, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Services",      href: "/services"      },
  { label: "Service Area",  href: "/service-area"  },
  { label: "About",         href: "/about"         },
  { label: "FAQ",           href: "/faq"           },
  { label: "Contact",       href: "/contact"       },
];

const serviceLinks = [
  "Standard Home Inspection",
  "Drone Roof Inspection",
  "Thermal Infrared Imaging",
  "Mold & Air Quality Testing",
  "New Construction Inspections",
  "Foundation & Structural",
  "Septic, Sewer & Well Testing",
  "Commercial Inspections",
];

export default function Footer() {
  return (
    <footer className="bg-[#0a1728] text-white">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <p className="font-heading text-[1.1rem] font-semibold text-white tracking-tight leading-none">
                North Alabama
              </p>
              <p className="text-[0.56rem] tracking-[0.22em] uppercase text-gold font-medium mt-1">
                Inspection Services, LLC
              </p>
            </div>

            <p className="text-[0.78rem] text-white/38 font-light leading-[1.7] mb-6 max-w-[190px]">
              Licensed home inspections across five counties in North Alabama.
            </p>

            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[0.6rem] tracking-[0.16em] uppercase text-white/35 hover:text-gold transition-colors"
            >
              <Facebook size={12} strokeWidth={1.5} />
              Facebook
            </a>
          </div>

          {/* Navigate */}
          <div>
            <p className="text-[0.56rem] tracking-[0.22em] uppercase text-white/30 font-semibold mb-5">
              Navigate
            </p>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[0.78rem] text-white/45 hover:text-white transition-colors font-light"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-[0.56rem] tracking-[0.22em] uppercase text-white/30 font-semibold mb-5">
              Services
            </p>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-[0.78rem] text-white/35 hover:text-white/70 font-light transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[0.56rem] tracking-[0.22em] uppercase text-white/30 font-semibold mb-5">
              Contact
            </p>
            <div className="flex flex-col gap-5">
              <a href="tel:2566300068" className="flex items-start gap-3 group">
                <Phone size={13} className="text-gold mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.55rem] tracking-[0.14em] uppercase text-white/28 mb-0.5">Phone / Text</p>
                  <p className="text-[0.82rem] text-white/60 group-hover:text-white transition-colors font-medium">
                    256-630-0068
                  </p>
                </div>
              </a>

              <a href="mailto:northalabama_inspections@yahoo.com" className="flex items-start gap-3 group">
                <Mail size={13} className="text-gold mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.55rem] tracking-[0.14em] uppercase text-white/28 mb-0.5">Email</p>
                  <p className="text-[0.78rem] text-white/55 group-hover:text-white transition-colors font-light break-all leading-[1.5]">
                    northalabama_inspections
                    <wbr />
                    @yahoo.com
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <MapPin size={13} className="text-gold mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.55rem] tracking-[0.14em] uppercase text-white/28 mb-0.5">Based in</p>
                  <p className="text-[0.78rem] text-white/45 font-light">Henagar, Alabama</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[0.56rem] text-white/22 tracking-[0.12em] uppercase">
            &copy; {new Date().getFullYear()} North Alabama Inspection Services, LLC
          </p>
          <div className="flex items-center gap-5">
            <p className="text-[0.56rem] text-white/22 tracking-[0.12em] uppercase">
              AL Home Inspector License #HI-4284
            </p>
            <p className="text-[0.56rem] text-white/18 tracking-[0.12em] uppercase hidden sm:block">
              Billy McKee, Inspector
            </p>
          </div>
        </div>
      </div>

    </footer>
  );
}
