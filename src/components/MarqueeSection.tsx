import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from "@/data/galleryData";

const WORDS = [
  "Convocation 2027",
  "Frame Your Milestone",
  "SLTC Media Unit",
  "4K Cinema Reels",
];

function Strip({
  images,
  direction,
}: {
  images: string[];
  direction: "left" | "right";
}) {
  const loop = [...images, ...images];
  return (
    <div className="bg-[#0A1428] py-2">
      <div className="film-holes h-2" />
      <div className="overflow-hidden py-2">
        <div
          className={`flex w-max gap-3 ${
            direction === "left" ? "marquee-left" : "marquee-right"
          }`}
        >
          {loop.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              className="h-36 w-56 shrink-0 rounded-md object-cover grayscale transition duration-500 hover:grayscale-0 sm:h-44 sm:w-64"
            />
          ))}
        </div>
      </div>
      <div className="film-holes h-2" />
    </div>
  );
}

export function MarqueeSection() {
  const loopWords = [...WORDS, ...WORDS];

  return (
    <section
      aria-hidden="true"
      className="marquee-pause relative overflow-hidden bg-[#050D1E] py-10"
    >
      <div className="overflow-hidden pb-8">
        <div className="marquee-left flex w-max items-center gap-10 whitespace-nowrap">
          {loopWords.map((w, i) => (
            <span key={i} className="flex items-center gap-10">
              <span
                className={`text-6xl font-extrabold uppercase tracking-tight sm:text-8xl ${
                  i % 2 === 0 ? "text-outline" : "text-white"
                }`}
              >
                {w}
              </span>
              <span className="text-4xl text-sky-300">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="-rotate-1 space-y-3">
        <Strip images={MARQUEE_ROW_1} direction="left" />
        <Strip images={MARQUEE_ROW_2} direction="right" />
      </div>
    </section>
  );
}
