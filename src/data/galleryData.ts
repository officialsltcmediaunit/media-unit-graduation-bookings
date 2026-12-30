import type { PreviousAlbum } from "./graduationData";

export const HERO_BG_IMAGE = "/images/shoots/dilushi-pabasara/NK708537.jpg";

// Row 1 & Row 2 use 26 completely distinct landscape frames (13 per row, zero overlap)
export const MARQUEE_ROW_1 = [
  "/images/shoots/dilushi-pabasara/NK708537.jpg",
  "/images/shoots/salinda-prabath/NK709632.jpg",
  "/images/shoots/dasun-gimhana/DSC01713.jpg",
  "/images/shoots/oshani-dihara-dewandi/DSC01292.jpg",
  "/images/shoots/dilushi-pabasara/NK708523.jpg",
  "/images/shoots/salinda-prabath/DSC09304.jpg",
  "/images/shoots/dasun-gimhana/DSC01838.jpg",
  "/images/shoots/oshani-dihara-dewandi/DSC01422.jpg",
  "/images/shoots/dilushi-pabasara/NK708548.jpg",
  "/images/shoots/salinda-prabath/DSC09329.jpg",
  "/images/shoots/dilushi-pabasara/NK708561.jpg",
  "/images/shoots/salinda-prabath/NK709565.jpg",
  "/images/shoots/dilushi-pabasara/NK708570.jpg",
];

export const MARQUEE_ROW_2 = [
  "/images/shoots/salinda-prabath/NK709615.jpg",
  "/images/shoots/oshani-dihara-dewandi/DSC01673.jpg",
  "/images/shoots/dasun-gimhana/DSC01732.jpg",
  "/images/shoots/dilushi-pabasara/NK708540.jpg",
  "/images/shoots/salinda-prabath/DSC09317.jpg",
  "/images/shoots/oshani-dihara-dewandi/DSC01302.jpg",
  "/images/shoots/dilushi-pabasara/NK708550.jpg",
  "/images/shoots/salinda-prabath/DSC09346.jpg",
  "/images/shoots/dilushi-pabasara/NK708555.jpg",
  "/images/shoots/salinda-prabath/DSC09357.jpg",
  "/images/shoots/dilushi-pabasara/NK708567.jpg",
  "/images/shoots/salinda-prabath/NK709579.jpg",
  "/images/shoots/dilushi-pabasara/NK708600.jpg",
];

export interface HeroFrame {
  src: string;
  className: string;
  rotate: number;
  depth: number;
  delay: number;
  mobile?: boolean;
}

// 4 portrait frames — one from each graduate's shoot
export const HERO_FRAMES: HeroFrame[] = [
  {
    src: "/images/shoots/dasun-gimhana/DSC01705.jpg",
    className: "hidden md:block md:top-[16%] md:left-[4%] md:w-44",
    rotate: -9,
    depth: 18,
    delay: 0,
    mobile: true,
  },
  {
    src: "/images/shoots/oshani-dihara-dewandi/DSC01106.jpg",
    className: "hidden md:block md:top-[54%] md:left-[10%] md:w-52",
    rotate: 6,
    depth: 30,
    delay: 0.14,
    mobile: true,
  },
  {
    src: "/images/shoots/dilushi-pabasara/NK708453.jpg",
    className: "hidden md:block md:top-[14%] md:right-[5%] md:w-56",
    rotate: 7,
    depth: 24,
    delay: 0.28,
    mobile: true,
  },
  {
    src: "/images/shoots/salinda-prabath/NK709554.jpg",
    className: "hidden md:block md:top-[52%] md:right-[8%] md:w-44",
    rotate: -6,
    depth: 36,
    delay: 0.42,
    mobile: true,
  },
];

const DASUN_FILES = [
  "DSC01705.jpg",
  "DSC01713.jpg",
  "DSC01720.jpg",
  "DSC01723.jpg",
  "DSC01725.jpg",
  "DSC01732.jpg",
  "DSC01739.jpg",
  "DSC01751.jpg",
  "DSC01757.jpg",
  "DSC01764.jpg",
  "DSC01786.jpg",
  "DSC01794.jpg",
  "DSC01827.jpg",
  "DSC01838.jpg",
  "DSC01845.jpg",
  "DSC01854.jpg",
  "DSC01859.jpg",
  "DSC01869.jpg",
  "DSC01871-Enhanced-NR.jpg",
  "DSC01896-Enhanced-NR.jpg",
];

const DILUSHI_FILES = [
  "NK708428.jpg",
  "NK708431.jpg",
  "NK708453.jpg",
  "NK708463.jpg",
  "NK708469.jpg",
  "NK708471.jpg",
  "NK708478.jpg",
  "NK708485.jpg",
  "NK708489.jpg",
  "NK708501.jpg",
  "NK708505.jpg",
  "NK708515.jpg",
  "NK708523.jpg",
  "NK708524.jpg",
  "NK708531.jpg",
  "NK708537.jpg",
  "NK708540.jpg",
  "NK708548.jpg",
  "NK708550.jpg",
  "NK708555.jpg",
  "NK708561.jpg",
  "NK708567.jpg",
  "NK708570.jpg",
  "NK708585.jpg",
  "NK708600.jpg",
  "NK708609.jpg",
  "NK708622.jpg",
  "NK708624.jpg",
  "NK708631.jpg",
  "NK708639.jpg",
  "NK708656.jpg",
  "NK708676.jpg",
  "NK708678.jpg",
];

const OSHANI_FILES = [
  "DSC01075.jpg",
  "DSC01106.jpg",
  "DSC01199.jpg",
  "DSC01270.jpg",
  "DSC01292.jpg",
  "DSC01302.jpg",
  "DSC01325.jpg",
  "DSC01358.jpg",
  "DSC01373.jpg",
  "DSC01378.jpg",
  "DSC01397.jpg",
  "DSC01411.jpg",
  "DSC01414.jpg",
  "DSC01422.jpg",
  "DSC01443.jpg",
  "DSC01461.jpg",
  "DSC01473-Enhanced-NR.jpg",
  "DSC01481.jpg",
  "DSC01529.jpg",
  "DSC01545.jpg",
  "DSC01557.jpg",
  "DSC01569.jpg",
  "DSC01598.jpg",
  "DSC01617.jpg",
  "DSC01626.jpg",
  "DSC01639.jpg",
  "DSC01653.jpg",
  "DSC01673.jpg",
];

const SALINDA_FILES = [
  "DSC09225.jpg",
  "DSC09269.jpg",
  "DSC09273.jpg",
  "DSC09275.jpg",
  "DSC09295.jpg",
  "DSC09304.jpg",
  "DSC09313.jpg",
  "DSC09317.jpg",
  "DSC09321.jpg",
  "DSC09329.jpg",
  "DSC09334.jpg",
  "DSC09343.jpg",
  "DSC09346.jpg",
  "DSC09357.jpg",
  "NK709554.jpg",
  "NK709557.jpg",
  "NK709565.jpg",
  "NK709579.jpg",
  "NK709606.jpg",
  "NK709615.jpg",
  "NK709622.jpg",
  "NK709625.jpg",
  "NK709632.jpg",
  "NK709639.jpg",
];

export const ALBUMS: PreviousAlbum[] = [
  {
    id: "dilushi-pabasara",
    title: "Dilushi Pabasara",
    event: "SLTC Convocation Portrait Session",
    year: "2025",
    photoCount: DILUSHI_FILES.length,
    location: "SLTC Campus Grounds",
    coverImage: "/images/shoots/dilushi-pabasara/NK708453.jpg",
    description:
      "Solo regalia portraits, campus courtyard frames, and family celebration moments captured by SLTC Media Unit.",
    photos: DILUSHI_FILES.map((file, idx) => ({
      src: `/images/shoots/dilushi-pabasara/${file}`,
      caption: `Dilushi Pabasara • Frame ${String(idx + 1).padStart(2, "0")}`,
    })),
  },
  {
    id: "dasun-gimhana",
    title: "Dasun Gimhana",
    event: "SLTC Convocation Portrait Session",
    year: "2025",
    photoCount: DASUN_FILES.length,
    location: "SLTC Campus Gardens",
    coverImage: "/images/shoots/dasun-gimhana/DSC01705.jpg",
    description:
      "Candid family moments, regalia portraits, and outdoor convocation highlights captured across SLTC campus.",
    photos: DASUN_FILES.map((file, idx) => ({
      src: `/images/shoots/dasun-gimhana/${file}`,
      caption: `Dasun Gimhana • Frame ${String(idx + 1).padStart(2, "0")}`,
    })),
  },
  {
    id: "oshani-dihara-dewandi",
    title: "Oshani Dihara Dewandi",
    event: "SLTC Convocation Portrait Session",
    year: "2025",
    photoCount: OSHANI_FILES.length,
    location: "SLTC Main Lawn",
    coverImage: "/images/shoots/oshani-dihara-dewandi/DSC01106.jpg",
    description:
      "Editorial graduation portraits and proud family photographs in full academic regalia.",
    photos: OSHANI_FILES.map((file, idx) => ({
      src: `/images/shoots/oshani-dihara-dewandi/${file}`,
      caption: `Oshani Dihara Dewandi • Frame ${String(idx + 1).padStart(2, "0")}`,
    })),
  },
  {
    id: "salinda-prabath",
    title: "Salinda Prabath",
    event: "SLTC Convocation Portrait Session",
    year: "2025",
    photoCount: SALINDA_FILES.length,
    location: "SLTC Campus & Steps",
    coverImage: "/images/shoots/salinda-prabath/NK709554.jpg",
    description:
      "Full convocation session featuring Salinda Prabath Pasindu Jayasingha — solo architectural frames, friends, and family portraits.",
    photos: SALINDA_FILES.map((file, idx) => ({
      src: `/images/shoots/salinda-prabath/${file}`,
      caption: `Salinda Prabath • Frame ${String(idx + 1).padStart(2, "0")}`,
    })),
  },
];
