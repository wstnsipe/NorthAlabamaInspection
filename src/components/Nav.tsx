"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Services",     href: "/services"      },
  { label: "Service Area", href: "/service-area"  },
  { label: "About",        href: "/about"         },
  { label: "FAQ",          href: "/faq"           },
  { label: "Contact",      href: "/contact"       },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset state on route change
  useEffect(() => {
    setScrolled(false);
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  // Lock body scroll when mobile nav is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // On non-home pages, always use the light nav style
  const isLight = scrolled || !isHome;

  return (
    <>
      <nav
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isLight
            ? "bg-white/97 backdrop-blur-sm shadow-[0_1px_0_rgba(229,227,223,0.8)]"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link href="/" className="flex flex-col leading-none group">
              <span
                className={[
                  "font-heading text-xl font-semibold tracking-tight transition-colors duration-300",
                  isLight ? "text-navy" : "text-white",
                ].join(" ")}
              >
                North Alabama
              </span>
              <span className="text-[0.6rem] tracking-[0.22em] uppercase font-sans font-medium text-gold">
                Inspection Services
              </span>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={[
                      "text-[0.72rem] tracking-[0.1em] uppercase font-medium transition-colors duration-200",
                      isActive
                        ? "text-gold"
                        : isLight
                          ? "text-ink hover:text-gold"
                          : "text-white/80 hover:text-white",
                    ].join(" ")}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:2566300068"
                className={[
                  "flex items-center gap-2 text-[0.72rem] tracking-[0.08em] font-medium transition-colors duration-200",
                  isLight ? "text-ink hover:text-gold" : "text-white/80 hover:text-white",
                ].join(" ")}
              >
                <Phone size={13} />
                256-630-0068
              </a>
              <Link href="/contact" className="btn-gold">
                Schedule Inspection
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className={[
                "lg:hidden p-2 transition-colors",
                isLight ? "text-navy" : "text-white",
              ].join(" ")}
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer */}
          <div className="relative ml-auto w-full max-w-xs bg-navy h-full flex flex-col p-8">
            {/* Close */}
            <div className="flex justify-between items-center mb-10">
              <span className="font-heading text-white text-lg">Menu</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Close navigation"
              >
                <X size={22} />
              </button>
            </div>

            {/* Links */}
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={[
                    "text-sm tracking-widest uppercase font-medium py-3 border-b border-white/10 transition-colors",
                    pathname === link.href ? "text-gold" : "text-white/80 hover:text-white",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile CTA block */}
            <div className="mt-auto flex flex-col gap-3">
              <a
                href="tel:2566300068"
                className="flex items-center gap-2 text-white/70 text-sm hover:text-white transition-colors"
              >
                <Phone size={14} />
                256-630-0068
              </a>
              <Link
                href="/contact"
                className="btn-gold w-full justify-center"
                onClick={() => setMobileOpen(false)}
              >
                Schedule Inspection
              </Link>
              <a
                href="mailto:northalabama_inspections@yahoo.com"
                className="btn-ghost-white w-full justify-center"
                onClick={() => setMobileOpen(false)}
              >
                Send an Email
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
