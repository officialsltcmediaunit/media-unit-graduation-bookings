"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { PreviousAlbum } from "@/data/graduationData";
import { ALBUMS } from "@/data/galleryData";

export function AlbumsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [activeAlbum, setActiveAlbum] = useState<PreviousAlbum | null>(null);
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);

  // Vertical scroll drives a horizontal slide of the gallery track
  useEffect(() => {
    let dist = 0;

    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      dist = Math.max(0, track.scrollWidth - window.innerWidth);
      setHeight(dist + window.innerHeight);
    };

    const update = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };

    measure();
    update();
    const onResize = () => {
      measure();
      update();
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
    };
  }, []);

  const closeAlbum = () => {
    setZoomIndex(null);
    setActiveAlbum(null);
  };

  return (
    <section
      id="albums"
      ref={sectionRef}
      className="relative bg-[#050D1E] text-white"
      style={{ height: height ? `${height}px` : "380vh" }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(56,189,248,0.14),transparent_55%)]" />

        <div
          ref={trackRef}
          className="relative flex w-max items-center gap-8 px-[6vw] will-change-transform"
        >
          {/* Intro panel */}
          <div className="w-[82vw] shrink-0 pr-4 sm:w-[44vw] lg:w-[34vw]">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
              Gallery
            </p>
            <h2 className="mt-3 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
              Moments
              <br />
              <span className="text-outline">we&apos;ve held.</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm text-slate-300 sm:text-base">
              Keep scrolling — our real convocation shoots slide sideways. Tap
              any graduate&apos;s album to browse the full shoot.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-300">
              Scroll <ArrowRight className="h-4 w-4" />
            </span>
          </div>

          {ALBUMS.map((album, i) => (
            <button
              key={album.id}
              type="button"
              onClick={() => {
                setZoomIndex(null);
                setActiveAlbum(album);
              }}
              className={`group relative h-[58vh] w-[72vw] shrink-0 overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0A1A35] text-left shadow-2xl transition duration-500 hover:border-sky-300/70 sm:w-[38vw] lg:w-[26vw] ${
                i % 2 === 1 ? "mt-16" : "-mt-10"
              }`}
            >
              <img
                src={album.coverImage}
                alt={album.title}
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050D1E] via-[#050D1E]/30 to-transparent" />

              <span className="text-outline absolute right-4 top-2 text-6xl font-extrabold leading-none">
                0{i + 1}
              </span>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold leading-tight">
                  {album.title}
                </h3>
              </div>
            </button>
          ))}

          {/* End panel */}
          <div className="flex h-[58vh] w-[72vw] shrink-0 flex-col items-start justify-center rounded-[1.75rem] border border-dashed border-white/25 p-8 sm:w-[32vw] lg:w-[24vw]">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
              Your turn
            </p>
            <h3 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Be in the next album.
            </h3>
            <Link
              href="/book"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#071426] transition hover:bg-sky-100"
            >
              <span>Book Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Horizontal progress */}
        <div className="absolute bottom-8 left-[6vw] right-[6vw] h-px bg-white/15">
          <div
            ref={barRef}
            className="h-full origin-left bg-sky-300"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {/* Full Album Masonry Gallery Modal */}
      {activeAlbum && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#040B16]/90 p-3 backdrop-blur-md sm:p-6">
          <div className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A1A35] text-white shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
              <h3 className="text-2xl font-bold sm:text-3xl">
                {activeAlbum.title}
              </h3>

              <button
                type="button"
                onClick={closeAlbum}
                className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-200 transition hover:bg-white/15 hover:text-white"
                aria-label="Close album preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Masonry grid preserving natural portrait & landscape ratios */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-8">
              <div className="columns-2 gap-2.5 space-y-2.5 sm:gap-4 sm:space-y-4 lg:columns-3">
                {activeAlbum.photos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setZoomIndex(idx)}
                    className="group block w-full break-inside-avoid overflow-hidden rounded-xl border border-white/10 bg-[#050D1E] text-left transition hover:border-sky-300/60 sm:rounded-2xl"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="lazy"
                      className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#071426] px-6 py-4 sm:px-8">
              <span className="text-xs text-slate-300">
                Click any photo to view full screen
              </span>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={closeAlbum}
                  className="rounded-xl border border-white/20 px-5 py-2.5 text-xs font-semibold hover:bg-white/10"
                >
                  Close
                </button>
                <Link
                  href="/book"
                  onClick={closeAlbum}
                  className="rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#071426] hover:bg-sky-100"
                >
                  Book Your Shoot
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-screen single-photo lightbox */}
      {activeAlbum && zoomIndex !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4">
          <button
            type="button"
            onClick={() => setZoomIndex(null)}
            className="absolute right-5 top-5 rounded-full border border-white/20 bg-white/10 p-2.5 text-white hover:bg-white/20"
            aria-label="Close full screen photo"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setZoomIndex(
                (zoomIndex - 1 + activeAlbum.photos.length) %
                  activeAlbum.photos.length
              )
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-3 text-white hover:bg-white/20 sm:left-6"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <img
            src={activeAlbum.photos[zoomIndex].src}
            alt={activeAlbum.photos[zoomIndex].caption}
            className="max-h-[88vh] max-w-[88vw] rounded-xl object-contain shadow-2xl"
          />

          <button
            type="button"
            onClick={() =>
              setZoomIndex((zoomIndex + 1) % activeAlbum.photos.length)
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-3 text-white hover:bg-white/20 sm:right-6"
            aria-label="Next photo"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            {zoomIndex + 1} / {activeAlbum.photos.length}
          </div>
        </div>
      )}
    </section>
  );
}
