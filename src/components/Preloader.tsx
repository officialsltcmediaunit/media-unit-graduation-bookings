"use client";

import { useEffect, useState } from "react";
import { Aperture } from "lucide-react";

const FLASH_IMAGES = [
  "/images/shoots/dilushi-pabasara/NK708537.jpg",
  "/images/shoots/salinda-prabath/NK709632.jpg",
  "/images/shoots/dasun-gimhana/DSC01713.jpg",
  "/images/shoots/oshani-dihara-dewandi/DSC01292.jpg",
  "/images/shoots/salinda-prabath/NK709615.jpg",
  "/images/shoots/dilushi-pabasara/NK708561.jpg",
];

const DURATION = 2600;

type Phase = "loading" | "flash" | "iris" | "done";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [frame, setFrame] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");

  // Lock scrolling while the intro plays
  useEffect(() => {
    if (phase === "done") {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  // Counter 0 -> 100 with easing
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase("flash");
        setTimeout(() => setPhase("iris"), 220);
        setTimeout(() => setPhase("done"), 220 + 1000);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Rapid "camera roll" of graduation photos
  useEffect(() => {
    const id = setInterval(
      () => setFrame((f) => (f + 1) % FLASH_IMAGES.length),
      230
    );
    return () => clearInterval(id);
  }, []);

  if (phase === "done") return null;

  const seconds = ((progress / 100) * (DURATION / 1000)).toFixed(2);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] overflow-hidden bg-[#02060F] text-white ${
        phase === "iris" ? "iris-open" : ""
      }`}
    >
      {/* Camera roll */}
      {FLASH_IMAGES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-none ${
            i === frame ? "opacity-55" : "opacity-0"
          }`}
          style={{ filter: "grayscale(0.25) contrast(1.1)" }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(2,6,15,0.35),rgba(2,6,15,0.92))]" />
      <div className="bg-grid-dark absolute inset-0 opacity-30" />

      {/* Viewfinder */}
      <div className="pointer-events-none absolute inset-5 sm:inset-10">
        <span className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-white/70" />
        <span className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-white/70" />
        <span className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-white/70" />
        <span className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-white/70" />

        <div className="absolute left-0 top-12 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest sm:top-14">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />
          <span>REC</span>
        </div>
        <div className="absolute right-0 top-12 font-mono text-[11px] font-semibold tracking-widest text-sky-200 sm:top-14">
          00:00:0{seconds.split(".")[0]}:{seconds.split(".")[1]}
        </div>
        <div className="absolute bottom-12 left-0 font-mono text-[11px] tracking-widest text-slate-300 sm:bottom-14">
          4K • 24 FPS • RAW
        </div>
        <div className="absolute bottom-12 right-0 font-mono text-[11px] tracking-widest text-slate-300 sm:bottom-14">
          FRAME {String(frame + 1).padStart(2, "0")}/{FLASH_IMAGES.length}
        </div>

        {/* Focus box that tightens as loading completes */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/60 transition-all duration-200"
          style={{
            width: `${Math.max(18, 60 - progress * 0.42)}vmin`,
            height: `${Math.max(18, 60 - progress * 0.42)}vmin`,
            borderColor:
              progress >= 100 ? "rgba(74,222,128,0.95)" : "rgba(255,255,255,0.55)",
          }}
        />
      </div>

      {/* Center: liquid-fill counter */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="relative select-none font-extrabold leading-none tracking-tighter">
          <span className="text-outline block text-[28vw] sm:text-[17rem]">
            {String(progress).padStart(2, "0")}
          </span>
          <span
            className="absolute inset-0 block bg-gradient-to-t from-sky-300 to-white bg-clip-text text-[28vw] text-transparent sm:text-[17rem]"
            style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }}
          >
            {String(progress).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-sky-200 sm:text-xs">
          <Aperture className="h-4 w-4 animate-spin [animation-duration:3s]" />
          Developing your memories
        </p>
      </div>

      {/* Shutter flash */}
      {phase !== "loading" && (
        <div className="shutter-flash pointer-events-none absolute inset-0 z-20 bg-white" />
      )}
    </div>
  );
}
