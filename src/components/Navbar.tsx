"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Packages", href: "/#packages" },
  { label: "Gallery", href: "/#albums" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu when the route changes or the screen grows to desktop
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl">
        <header className="rounded-full border border-white/45 bg-white/65 px-4 py-2.5 shadow-[0_8px_32px_rgba(5,13,30,0.18)] ring-1 ring-white/30 backdrop-blur-2xl sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex shrink-0 items-center"
            >
              <img
                src="/images/media-unit-logo.png"
                alt="SLTC Media Unit"
                className="h-9 w-auto object-contain sm:h-10"
              />
            </Link>

            <nav className="hidden items-center gap-3 md:flex lg:gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-[#1D4ED8] transition hover:bg-white/60 hover:text-[#0F1B4C]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-sm transition sm:px-6 ${
                  pathname === "/book"
                    ? "bg-[#1D4ED8]"
                    : "bg-[#0F1B4C] hover:bg-[#172A6E]"
                }`}
              >
                Book Now
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0F1B4C]/20 bg-white/70 text-[#0F1B4C] transition hover:bg-white md:hidden"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile dropdown panel (separate from the pill so it never distorts it) */}
        {mobileOpen && (
          <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-3xl border border-white/60 bg-white/95 p-2 shadow-[0_20px_50px_rgba(5,13,30,0.3)] backdrop-blur-2xl md:hidden">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-2xl px-5 py-3.5 text-base font-semibold text-[#0F1B4C] transition hover:bg-sky-50 active:bg-sky-100"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
