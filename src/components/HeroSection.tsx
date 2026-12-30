"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { HERO_BG_IMAGE, HERO_FRAMES } from "@/data/galleryData";

// Seconds to wait so the intro runs after the preloader curtain lifts
const BASE = 3.0;

const MOBILE_TILTS = [-5, 0, 5];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative -mt-20 flex min-h-screen items-center justify-center overflow-hidden bg-[#050D1E] pt-28 pb-16 text-white"
    >
      {/* Atmosphere */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG_IMAGE}
          alt="SLTC Convocation Graduation Portrait"
          className="h-full w-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,13,30,0.05)_0%,rgba(5,13,30,0.55)_85%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050D1E] to-transparent" />
        <div className="bg-grid-dark absolute inset-0 opacity-25" />
      </div>

      {/* Flying graduation prints (tablet / desktop only, static position) */}
      {HERO_FRAMES.map((frame, i) => (
        <div
          key={i}
          className={`pointer-events-none absolute z-[1] ${frame.className}`}
        >
          <div className="hero-bob" style={{ animationDelay: `${i * -1.3}s` }}>
            <div
              className="hero-frame overflow-hidden rounded-sm border-[7px] border-white bg-white shadow-[0_25px_60px_rgba(0,0,0,0.55)]"
              style={
                {
                  "--r": `${frame.rotate}deg`,
                  animationDelay: `${BASE + frame.delay}s`,
                } as React.CSSProperties
              }
            >
              <img
                src={frame.src}
                alt=""
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>
        </div>
      ))}

      {/* Headline */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        {/* Soft spotlight keeps the copy punchy over the brighter photo */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(5,13,30,0.72)_0%,rgba(5,13,30,0.35)_45%,transparent_70%)]" />

        <div
          className="fade-rise mb-7 inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-[#050D1E]/60 px-4 py-1.5 text-xs font-semibold tracking-wide text-sky-200 backdrop-blur-md"
          style={{ animationDelay: `${BASE + 0.3}s` }}
        >
          <Sparkles className="h-3.5 w-3.5 text-sky-300" />
          <span>SLTC Convocation 2027 • Bookings Now Open</span>
        </div>

        <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-6xl lg:text-8xl">
          <span className="line-mask">
            <span style={{ animationDelay: `${BASE + 0.35}s` }}>
              Every sleepless
            </span>
          </span>
          <span className="line-mask">
            <span style={{ animationDelay: `${BASE + 0.5}s` }}>night,</span>
          </span>
          <span className="line-mask">
            <span
              className="text-shimmer bg-gradient-to-r from-sky-300 via-white to-sky-300 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(56,189,248,0.55)]"
              style={{ animationDelay: `${BASE + 0.65}s` }}
            >
              framed forever.
            </span>
          </span>
        </h1>

        <p
          className="fade-rise mx-auto mt-7 max-w-lg text-base font-medium leading-relaxed text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-lg"
          style={{ animationDelay: `${BASE + 0.95}s` }}
        >
          Official graduation portraits, family sessions and 4K cinema reels by
          the SLTC Media Unit.
        </p>

        <div
          className="fade-rise mt-9 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: `${BASE + 1.1}s` }}
        >
          <Link
            href="/book"
            className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#050D1E] shadow-xl shadow-sky-500/20 transition hover:-translate-y-0.5 hover:bg-sky-100"
          >
            <span>Book Your Session</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/#packages"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#050D1E]/50 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/60 hover:bg-white/10"
          >
            Explore Packages
          </Link>
        </div>

        {/* Mobile: clear, larger prints in normal flow (no overlap with text) */}
        <div
          className="fade-rise mt-12 flex items-start justify-center gap-3 md:hidden"
          style={{ animationDelay: `${BASE + 1.3}s` }}
        >
          {HERO_FRAMES.slice(0, 3).map((frame, i) => (
            <div
              key={i}
              className="w-[30%] max-w-[130px] overflow-hidden rounded-sm border-[5px] border-white bg-white shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
              style={{
                transform: `rotate(${MOBILE_TILTS[i]}deg) translateY(${i === 1 ? 14 : 0}px)`,
              }}
            >
              <img
                src={frame.src}
                alt=""
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
