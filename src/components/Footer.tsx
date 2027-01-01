"use client";

import Link from "next/link";
import {
  ArrowUp,
  ExternalLink,
  Mail,
  MapPin,
} from "lucide-react";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/media-unit-of-sltc/",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 448 512" aria-hidden="true">
        <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/SLTCMedia",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 320 512" aria-hidden="true">
        <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sltc_media?igsh=NXRhNGJvZmJ0a3Nt",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 448 512" aria-hidden="true">
        <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@sltc_mediaunit?_r=1&_t=ZS-982A1AwQspE",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 448 512" aria-hidden="true">
        <path d="M448 209.91a210.06 210.06 0 0 1-122.77-39.25V349.38A162.55 162.55 0 1 1 185 188.31V278.2a74.62 74.62 0 1 0 52.23 71.18V0l88 0a121.18 121.18 0 0 0 1.86 22.17h0A122.18 122.18 0 0 0 381 102.39a121.43 121.43 0 0 0 67 20.14Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@insightsltc?si=Rr3OvvonsBfsBhTO",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 576 512" aria-hidden="true">
        <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
      </svg>
    ),
  },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-slate-200 bg-white pt-16 pb-10 text-[#071426]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-block">
              <img
                src="/images/media-unit-logo.png"
                alt="SLTC Media Unit"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <h3 className="mt-5 text-base font-bold text-[#0F1B4C]">
              SLTC Media Unit
            </h3>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-slate-600">
              Capturing, creating, and managing the university&apos;s media
              presence. We document history and celebrate excellence through
              professional storytelling.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-slate-300" />
              <h4 className="text-sm font-bold text-[#0F1B4C]">Quick Links</h4>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3.5 text-sm text-slate-600">
              <Link
                href="/#home"
                className="flex items-center gap-2 transition hover:text-[#1D4ED8]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                Home
              </Link>
              <Link
                href="/#packages"
                className="flex items-center gap-2 transition hover:text-[#1D4ED8]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                Packages
              </Link>
              <Link
                href="/#albums"
                className="flex items-center gap-2 transition hover:text-[#1D4ED8]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                Gallery
              </Link>
              <Link
                href="/#contact"
                className="flex items-center gap-2 transition hover:text-[#1D4ED8]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                Contact
              </Link>
              <Link
                href="/book"
                className="flex items-center gap-2 transition hover:text-[#1D4ED8]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                Booking
              </Link>
            </div>
          </div>

          {/* Find Us Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-slate-300" />
              <h4 className="text-sm font-bold text-[#0F1B4C]">Find Us</h4>
            </div>

            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <a
                href="mailto:mediaunit@sltc.ac.lk"
                className="flex items-center gap-3 transition hover:text-[#1D4ED8]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#1D4ED8]">
                  <Mail className="h-4 w-4" />
                </span>
                <span>mediaunit@sltc.ac.lk</span>
              </a>
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#1D4ED8]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>
                  Sri Lanka Technology Campus (SLTC), Padukka, Sri Lanka
                </span>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
              <div className="relative h-32 w-full">
                <iframe
                  title="Sri Lanka Technology Campus (SLTC) Map"
                  src="https://maps.google.com/maps?q=Sri%20Lanka%20Technology%20Campus%20Padukka&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href="https://maps.google.com/?q=Sri+Lanka+Technology+Campus+Padukka"
                  target="_blank"
                  rel="noreferrer"
                  className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8] shadow-sm hover:bg-white"
                >
                  <span>Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 border-t border-slate-200 pt-8 text-center text-[11px] font-medium uppercase tracking-[0.15em] text-slate-500">
          <p>© 2027 SLTC MEDIA UNIT. ALL RIGHTS RESERVED.</p>
          <p className="mt-2">
            DESIGNED &amp; DEVELOPED BY :{" "}
            <a
              href="https://www.linkedin.com/in/gimhan-inupa-samaraweera-199233375/"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-slate-800 transition hover:text-[#1D4ED8]"
            >
              GIMHAN INUPA
            </a>
          </p>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#1D4ED8] text-white shadow-lg shadow-[#1D4ED8]/30 transition hover:bg-[#0F1B4C]"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
