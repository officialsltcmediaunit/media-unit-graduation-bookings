export type PackageCategory = "photography" | "videography" | "combo";

export interface GraduationPackage {
  id: string;
  name: string;
  category: PackageCategory;
  tagline: string;
  priceLkr: number;
  durationMins: number;
  deliverables: string[];
  popular?: boolean;
  badge?: string;
}

export interface BookingAddon {
  id: string;
  name: string;
  description: string;
  priceLkr: number;
}

export interface SessionDateOption {
  id: string;
  label: string;
  dateStr: string;
  tag: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  period: "Morning" | "Midday" | "Golden Hour";
  spotsLeft: number;
}

export interface PreviousAlbum {
  id: string;
  title: string;
  event: string;
  year: string;
  photoCount: number;
  location: string;
  coverImage: string;
  description: string;
  photos: { src: string; caption: string }[];
}

export interface BookingRecord {
  bookingId: string;
  createdAt: string;
  packageId: string;
  packageName: string;
  addonIds: string[];
  dateId: string;
  dateLabel: string;
  timeSlotId: string;
  timeSlotLabel: string;
  venueZone: string;
  fullName: string;
  studentId: string;
  faculty: string;
  email: string;
  phone: string;
  notes: string;
  totalLkr: number;
}

export const GRADUATION_PACKAGES: GraduationPackage[] = [
  {
    id: "solo-portrait",
    name: "Solo Portrait",
    category: "photography",
    tagline: "Crisp editorial portraits in full academic regalia.",
    priceLkr: 6500,
    durationMins: 25,
    deliverables: [
      "15 color-graded high-resolution photos",
      "1 campus or indoor studio backdrop",
      "Guided posing for cap, gown & hood",
      "Private online gallery within 5 days",
    ],
  },
  {
    id: "signature-combo",
    name: "Signature Convocation Combo",
    category: "combo",
    tagline: "Complete photo + 4K cinema coverage for your big day.",
    priceLkr: 18500,
    durationMins: 60,
    popular: true,
    badge: "Most Popular",
    deliverables: [
      "50+ edited high-resolution photos",
      "60–90 sec 4K cinema reel (9:16 & 16:9)",
      "Solo, family & close-friends coverage",
      "Priority 48-hour 5-photo sneak peek",
    ],
  },
  {
    id: "cinema-reel",
    name: "Grad Cinema Reel",
    category: "videography",
    tagline: "A 4K slow-motion film crafted for sharing & keepsakes.",
    priceLkr: 13500,
    durationMins: 40,
    deliverables: [
      "60–90 sec 4K cinematic highlight film",
      "Vertical (Reels/TikTok) + 16:9 widescreen",
      "Licensed soundtrack & cinema color grade",
      "Cap-toss & walking motion sequences",
    ],
  },
];

export const BOOKING_ADDONS: BookingAddon[] = [
  {
    id: "express-24h",
    name: "Express 24h Sneak Peek",
    description: "Receive 10 edited photos within 24 hours of your shoot.",
    priceLkr: 2500,
  },
  {
    id: "framed-print",
    name: "12×18 Framed Fine-Art Print",
    description: "Museum-grade matte print in a classic black & gold frame.",
    priceLkr: 4500,
  },
  {
    id: "drone-sequence",
    name: "Aerial Drone Campus Shot",
    description: "4K aerial pull-back shot with your batch (weather permitting).",
    priceLkr: 3500,
  },
];

// Fixed Convocation Shoot Date (edit this single string when the official date is finalized)
export const CONVOCATION_DATE = "May 21, 2027";

export interface TimeSlotOption {
  id: string;
  time: string;
  tag: string;
}

// 1-Hour Booking Slots
export const BOOKING_TIME_SLOTS: TimeSlotOption[] = [
  { id: "0830", time: "08:30 AM – 09:30 AM", tag: "Morning" },
  { id: "0930", time: "09:30 AM – 10:30 AM", tag: "Morning" },
  { id: "1030", time: "10:30 AM – 11:30 AM", tag: "Morning" },
  { id: "1330", time: "01:30 PM – 02:30 PM", tag: "Afternoon" },
  { id: "1430", time: "02:30 PM – 03:30 PM", tag: "Afternoon" },
  { id: "1530", time: "03:30 PM – 04:30 PM", tag: "Afternoon" },
  { id: "1630", time: "04:30 PM – 05:30 PM", tag: "Golden Hour" },
];

export const VENUE_ZONES = [
  "Main Auditorium Lawn & Columns",
  "SLTC Media Unit Indoor Studio",
  "Central Courtyard & Library Steps",
  "Sunset Promenade (Golden Hour)",
];

export const FACULTIES = [
  "Faculty of Engineering",
  "Faculty of Computing & IT",
  "Faculty of Technology",
  "Faculty of Business",
  "Faculty of Music & Performing Arts",
  "Postgraduate / Other",
];

export interface ContactCard {
  id: string;
  role: string;
  name: string;
  image: string;
  phone: string;
  email: string;
}

export const CONTACT_CARDS: ContactCard[] = [
  {
    id: "booking-desk",
    role: "Bookings & Slots",
    name: "Gimhan Inupa",
    image: "/images/team/placeholder-avatar.svg",
    phone: "+94 77 123 4567",
    email: "bookings.media@sltc.ac.lk",
  },
  {
    id: "photo-lead",
    role: "Photography Lead",
    name: "Kavindu Perera",
    image: "/images/team/placeholder-avatar.svg",
    phone: "+94 71 234 5678",
    email: "photo.media@sltc.ac.lk",
  },
  {
    id: "video-lead",
    role: "Cinema & Reels Lead",
    name: "Nethmi Silva",
    image: "/images/team/placeholder-avatar.svg",
    phone: "+94 76 345 6789",
    email: "video.media@sltc.ac.lk",
  },
  {
    id: "album-support",
    role: "Delivery & Prints",
    name: "Sahan Jayasuriya",
    image: "/images/team/placeholder-avatar.svg",
    phone: "+94 75 456 7890",
    email: "mediaunit@sltc.ac.lk",
  },
];
