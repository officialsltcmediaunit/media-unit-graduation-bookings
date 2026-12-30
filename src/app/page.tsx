import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeSection } from "@/components/MarqueeSection";
import { PackagesSection } from "@/components/PackagesSection";
import { AlbumsSection } from "@/components/AlbumsSection";
import { Reveal } from "@/components/Reveal";
import { CONTACT_CARDS } from "@/data/graduationData";

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={`${className} fill-current`}
      viewBox="0 0 448 512"
      aria-hidden="true"
    >
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <MarqueeSection />

      <PackagesSection />

      <AlbumsSection />

      {/* Contact */}
      <section
        id="contact"
        className="relative overflow-hidden scroll-mt-20 bg-white py-28 text-[#071426]"
      >
        <div className="bg-grid-light pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="up" className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#1E40AF]">
              Need More Details?
            </p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Talk to the Media Unit team
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
              Questions about packages, group shoots or custom requests? Reach
              any coordinator directly.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACT_CARDS.map((card, i) => {
              const waDigits = card.phone.replace(/\D/g, "");
              return (
                <Reveal
                  key={card.id}
                  className="h-full"
                  variant={i % 2 === 0 ? "left" : "right"}
                  delay={i * 90}
                >
                  <div className="group flex h-full flex-col items-center rounded-3xl border border-slate-200 bg-white p-6 text-[#071426] shadow-[0_14px_40px_rgba(7,20,38,0.08)] transition duration-300 hover:-translate-y-2 hover:border-[#1D4ED8]/40 hover:shadow-[0_22px_55px_rgba(7,20,38,0.14)]">
                    {/* Chamfered portrait frame in site dark-blue & royal-blue */}
                    <div className="chamfer-frame w-44 bg-gradient-to-br from-[#071426] via-[#1D4ED8] to-[#071426] p-[3px] shadow-md sm:w-48">
                      <div className="chamfer-frame aspect-[4/4.4] w-full overflow-hidden bg-[#EFF6FF]">
                        <img
                          src={card.image}
                          alt={card.name}
                          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Centered uppercase name + role */}
                    <h3 className="mt-6 text-center text-base font-extrabold uppercase tracking-wider text-[#071426] sm:text-lg">
                      {card.name}
                    </h3>
                    <p className="mt-1 text-center text-xs font-bold text-[#1D4ED8] sm:text-sm">
                      {card.role}
                    </p>

                    {/* Two stacked chamfered contact bars (WhatsApp + Email) */}
                    <div className="mt-auto w-full space-y-2.5 pt-6">
                      <a
                        href={`https://wa.me/${waDigits}`}
                        target="_blank"
                        rel="noreferrer"
                        className="chamfer-bar group/bar flex w-full items-center gap-3 bg-[#071426] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0 text-sky-300 transition group-hover/bar:text-white" />
                        <span>{card.phone}</span>
                      </a>
                      <a
                        href={`mailto:${card.email}`}
                        className="chamfer-bar group/bar flex w-full items-center gap-3 bg-[#F1F5F9] px-4 py-3 text-xs font-semibold text-[#071426] transition hover:bg-[#071426] hover:text-white"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-[#1D4ED8] transition group-hover/bar:text-sky-300" />
                        <span className="truncate">{card.email}</span>
                      </a>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal variant="scale" className="mt-20">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#050D1E] via-[#0B1E3F] to-[#050D1E] p-10 text-center text-white shadow-2xl sm:p-14">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.2),transparent_65%)]" />
              <div className="relative">
                <h3 className="text-3xl font-extrabold sm:text-5xl">
                  Ready to lock in your slot?
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300">
                  Choose your date, time slot and campus zone on the booking
                  page.
                </p>
                <Link
                  href="/book"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#071426] shadow-lg transition hover:-translate-y-0.5 hover:bg-sky-100"
                >
                  <span>Go to Booking Page</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
