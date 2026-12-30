import Link from "next/link";
import { ArrowRight, Check, Clock, Sparkles } from "lucide-react";
import { GRADUATION_PACKAGES } from "@/data/graduationData";
import { Reveal } from "@/components/Reveal";

const CARD_STYLES = [
  "bg-gradient-to-br from-[#0B1E3F] to-[#050D1E]",
  "bg-gradient-to-br from-[#1D4ED8] to-[#0B1E5C]",
  "bg-gradient-to-br from-[#0F172A] to-[#020617]",
];

export function PackagesSection() {
  return (
    <section
      id="packages"
      className="relative scroll-mt-20 bg-white pt-24 pb-28 text-[#071426]"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up" className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1E40AF]/20 bg-sky-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#1E40AF]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Our 3 Graduation Packages</span>
          </div>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#071426] sm:text-5xl lg:text-6xl">
            Graduation Photography &amp;{" "}
            <span className="text-[#1D4ED8]">Cinema Packages</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 sm:text-base">
            Choose from our three signature convocation packages — Solo
            Portraits, Full Photo + 4K Combo Coverage, or a Cinematic Highlight
            Reel.
          </p>

          {/* Package topic pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {GRADUATION_PACKAGES.map((pkg, idx) => (
              <a
                key={pkg.id}
                href={`#pkg-${pkg.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#071426] shadow-sm transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <span className="font-mono text-[#1D4ED8]">0{idx + 1}</span>
                <span>{pkg.name}</span>
              </a>
            ))}
          </div>
        </Reveal>

        {/* Stacking cards */}
        <div className="mt-14">
          {GRADUATION_PACKAGES.map((pkg, i) => (
            <div
              id={`pkg-${pkg.id}`}
              key={pkg.id}
              className="sticky mb-10 scroll-mt-28 last:mb-0"
              style={{ top: `${96 + i * 22}px` }}
            >
              <div
                className={`relative overflow-hidden rounded-[2rem] border border-white/10 p-7 text-white shadow-[0_30px_80px_rgba(5,13,30,0.35)] sm:p-10 md:min-h-[24rem] ${
                  CARD_STYLES[i % CARD_STYLES.length]
                }`}
              >
                <span className="text-outline pointer-events-none absolute -right-2 -top-6 select-none text-[9rem] font-extrabold leading-none sm:text-[13rem]">
                  0{i + 1}
                </span>

                <div className="relative grid gap-8 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-100">
                        {pkg.category}
                      </span>
                      {pkg.badge && (
                        <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#071426]">
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-3xl font-extrabold sm:text-4xl">
                      {pkg.name}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-slate-200">
                      {pkg.tagline}
                    </p>

                    <div className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-2">
                      <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                        LKR {pkg.priceLkr.toLocaleString()}
                      </span>
                      <span className="mb-1.5 inline-flex items-center gap-1 text-xs font-medium text-sky-100">
                        <Clock className="h-3.5 w-3.5" />
                        {pkg.durationMins} mins session
                      </span>
                    </div>

                    <Link
                      href={`/book?package=${pkg.id}`}
                      className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#071426] transition hover:-translate-y-0.5 hover:bg-sky-100"
                    >
                      <span>Book This Package</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <ul className="space-y-3 md:col-span-6 md:pl-6">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white backdrop-blur-sm"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
