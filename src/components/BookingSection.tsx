"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
} from "lucide-react";
import {
  BOOKING_TIME_SLOTS,
  CONVOCATION_DATE,
  FACULTIES,
  GRADUATION_PACKAGES,
} from "@/data/graduationData";

interface BookingSectionProps {
  selectedPackageId: string;
  onSelectPackage: (pkgId: string) => void;
}

const PACKAGE_PREVIEWS: Record<string, string> = {
  "solo-portrait": "/images/shoots/dilushi-pabasara/NK708453.jpg",
  "signature-combo": "/images/shoots/dasun-gimhana/DSC01713.jpg",
  "cinema-reel": "/images/shoots/salinda-prabath/NK709632.jpg",
};

interface ConfirmedTicket {
  bookingId: string;
  packageName: string;
  priceLkr: number;
  durationMins: number;
  convocationDate: string;
  timeSlot: string;
  fullName: string;
  studentId: string;
  faculty: string;
  phone: string;
  notes: string;
}

export function BookingSection({
  selectedPackageId,
  onSelectPackage,
}: BookingSectionProps) {
  const [slotId, setSlotId] = useState(BOOKING_TIME_SLOTS[0].id);

  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [faculty, setFaculty] = useState(FACULTIES[0]);
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedTicket | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedPackage = useMemo(
    () =>
      GRADUATION_PACKAGES.find((p) => p.id === selectedPackageId) ??
      GRADUATION_PACKAGES[1],
    [selectedPackageId]
  );

  const selectedSlot =
    BOOKING_TIME_SLOTS.find((s) => s.id === slotId) ?? BOOKING_TIME_SLOTS[0];

  const previewImg =
    PACKAGE_PREVIEWS[selectedPackage.id] ??
    "/images/shoots/dilushi-pabasara/NK708537.jpg";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !studentId.trim() || !phone.trim()) {
      setError("Please enter your full name, Student ID, and WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: selectedPackage.id,
          timeSlot: selectedSlot.time,
          fullName,
          studentId,
          faculty,
          phone,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not complete your booking. Please try again.");
        return;
      }

      setConfirmed(data.booking as ConfirmedTicket);
    } catch {
      setError("Network error while submitting booking. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyTicket = async () => {
    if (!confirmed) return;
    const summary = [
      `SLTC Media Unit — Convocation 2027 Pass`,
      `Pass ID: ${confirmed.bookingId}`,
      `Graduate: ${confirmed.fullName} (${confirmed.studentId})`,
      `Faculty: ${confirmed.faculty}`,
      `Package: ${confirmed.packageName} — LKR ${confirmed.priceLkr.toLocaleString()}`,
      `Date: ${confirmed.convocationDate}`,
      `Time Slot: ${confirmed.timeSlot}`,
      `WhatsApp: ${confirmed.phone}`,
      confirmed.notes ? `Notes: ${confirmed.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <section className="relative -mt-20 min-h-screen overflow-hidden bg-[#050D1E] pt-28 pb-20 text-white sm:pt-32">
      {/* Subtle studio atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/shoots/dilushi-pabasara/NK708537.jpg"
          alt=""
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050D1E]/75 via-[#050D1E]/95 to-[#050D1E]" />
        <div className="bg-grid-dark absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-300 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-white backdrop-blur-md">
            <Calendar className="h-3.5 w-3.5 text-sky-300" />
            <span>Convocation Shoot Date: {CONVOCATION_DATE}</span>
          </span>
        </div>

        <div className="mt-6 max-w-xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Reserve your{" "}
            <span className="bg-gradient-to-r from-sky-300 via-white to-sky-300 bg-clip-text text-transparent">
              graduation shoot.
            </span>
          </h1>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            Pick your package and preferred 1-hour slot — your studio pass
            updates live on the right.
          </p>
        </div>

        {confirmed ? (
          /* Confirmed Perforated Studio Ticket View */
          <div className="mx-auto mt-10 max-w-xl">
            <div className="overflow-hidden rounded-[2rem] bg-white text-[#071426] shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
              <div className="bg-gradient-to-r from-[#071426] via-[#102A54] to-[#071426] px-7 py-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Booking Recorded
                  </span>
                  <span className="font-mono text-xs font-bold tracking-wider text-sky-300">
                    {confirmed.bookingId}
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                  You&apos;re booked, {confirmed.fullName.split(" ")[0]}!
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Your details have been saved. Our SLTC Media Unit coordinator
                  will confirm with you on WhatsApp.
                </p>
              </div>

              {/* Ticket perforation divider */}
              <div className="relative flex items-center bg-white py-1">
                <span className="-ml-3 h-6 w-6 rounded-full bg-[#050D1E]" />
                <div className="mx-2 flex-1 border-t-2 border-dashed border-slate-200" />
                <span className="-mr-3 h-6 w-6 rounded-full bg-[#050D1E]" />
              </div>

              <div className="space-y-4 px-7 pt-3 pb-7">
                <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[#F8FAFC] p-4 text-xs">
                  <div>
                    <p className="font-semibold uppercase tracking-wider text-slate-400">
                      Graduate
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#071426]">
                      {confirmed.fullName}
                    </p>
                    <p className="text-slate-500">{confirmed.studentId}</p>
                  </div>
                  <div>
                    <p className="font-semibold uppercase tracking-wider text-slate-400">
                      Package
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#1D4ED8]">
                      {confirmed.packageName}
                    </p>
                    <p className="font-semibold text-[#071426]">
                      LKR {confirmed.priceLkr.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold uppercase tracking-wider text-slate-400">
                      Shoot Date
                    </p>
                    <p className="mt-1 font-bold text-[#071426]">
                      {confirmed.convocationDate}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold uppercase tracking-wider text-slate-400">
                      Time Slot
                    </p>
                    <p className="mt-1 font-bold text-[#071426]">
                      {confirmed.timeSlot}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={copyTicket}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] py-3.5 text-xs font-bold text-[#071426] transition hover:bg-slate-100"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" />
                        Copied Pass
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#1D4ED8]" />
                        Copy Pass Details
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmed(null);
                      setFullName("");
                      setStudentId("");
                      setPhone("");
                      setNotes("");
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#071426] py-3.5 text-xs font-bold text-white transition hover:bg-[#1D4ED8]"
                  >
                    Book Another Slot
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Simple Split Console: Clean Form Left + Live Perforated Studio Pass Right */
          <form
            onSubmit={handleSubmit}
            className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start"
          >
            {/* Left: Single Clean White Studio Card */}
            <div className="rounded-[2rem] bg-white p-6 text-[#071426] shadow-2xl sm:p-8 lg:col-span-7">
              {/* 1. Package Pills */}
              <div>
                <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1D4ED8]">
                  01 • Select Package
                </label>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {GRADUATION_PACKAGES.map((pkg) => {
                    const active = pkg.id === selectedPackage.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => onSelectPackage(pkg.id)}
                        className={`rounded-2xl border p-3.5 text-left transition ${
                          active
                            ? "border-[#071426] bg-[#071426] text-white shadow-lg"
                            : "border-slate-200 bg-[#F8FAFC] text-[#071426] hover:border-[#1D4ED8]/50"
                        }`}
                      >
                        <p className="text-xs font-bold leading-snug">
                          {pkg.name}
                        </p>
                        <p
                          className={`mt-2 text-sm font-extrabold ${
                            active ? "text-sky-300" : "text-[#1D4ED8]"
                          }`}
                        >
                          LKR {pkg.priceLkr.toLocaleString()}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. 1-Hour Time Slots (Fixed Date) */}
              <div className="mt-7 border-t border-slate-100 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1D4ED8]">
                    02 • Select Time Slot
                  </label>
                  <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-bold text-[#1D4ED8]">
                    Date: {CONVOCATION_DATE}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {BOOKING_TIME_SLOTS.map((slot) => {
                    const active = slot.id === slotId;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSlotId(slot.id)}
                        className={`rounded-xl border px-3 py-2.5 text-left transition ${
                          active
                            ? "border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-sm"
                            : "border-slate-200 bg-[#F8FAFC] text-[#071426] hover:border-[#1D4ED8]/50"
                        }`}
                      >
                        <p
                          className={`text-[10px] font-semibold uppercase tracking-wider ${
                            active ? "text-sky-100" : "text-slate-400"
                          }`}
                        >
                          {slot.tag}
                        </p>
                        <p className="mt-0.5 text-xs font-extrabold">
                          {slot.time}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Minimal Graduate Inputs */}
              <div className="mt-7 border-t border-slate-100 pt-6">
                <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1D4ED8]">
                  03 • Your Details
                </label>

                <div className="mt-3 grid gap-3.5 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#071426] placeholder:text-slate-400 outline-none transition focus:border-[#1D4ED8] focus:bg-white"
                  />
                  <input
                    type="text"
                    required
                    placeholder="SLTC Student ID * (e.g. 22UG1-0452)"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#071426] placeholder:text-slate-400 outline-none transition focus:border-[#1D4ED8] focus:bg-white"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp Number * (e.g. 077 123 4567)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#071426] placeholder:text-slate-400 outline-none transition focus:border-[#1D4ED8] focus:bg-white"
                  />
                  <select
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#071426] outline-none transition focus:border-[#1D4ED8] focus:bg-white"
                  >
                    {FACULTIES.map((fac) => (
                      <option key={fac} value={fac}>
                        {fac}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Optional note (family joining, squad size, etc.)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#071426] placeholder:text-slate-400 outline-none transition focus:border-[#1D4ED8] focus:bg-white sm:col-span-2"
                  />
                </div>

                {error && (
                  <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#071426] py-4 text-sm font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Saving Booking...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Graduation Booking</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right: Unique Live-Updating Perforated Studio Pass */}
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#0D2144] to-[#071426] text-white shadow-[0_25px_80px_rgba(0,0,0,0.5)]">
                {/* Dynamic Package Photo Header */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={previewImg}
                    alt={selectedPackage.name}
                    className="h-full w-full object-cover object-top transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1C3A] via-[#0B1C3A]/30 to-transparent" />
                  <span className="absolute left-5 top-4 rounded-full border border-white/25 bg-[#050D1E]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-sky-300 backdrop-blur-md">
                    Live Studio Pass
                  </span>
                  <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-sky-300">
                        {selectedPackage.category}
                      </p>
                      <h3 className="text-xl font-extrabold text-white">
                        {selectedPackage.name}
                      </h3>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#071426]">
                      LKR {selectedPackage.priceLkr.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Pass Body */}
                <div className="px-6 pt-5 pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                        Pass Holder
                      </p>
                      <p className="mt-0.5 text-base font-extrabold uppercase tracking-wide text-white">
                        {fullName.trim() || "YOUR NAME"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                        Student ID
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-bold text-sky-300">
                        {studentId.trim().toUpperCase() || "22UGX-XXXX"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs">
                    <div className="flex items-start gap-2">
                      <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />
                      <div>
                        <p className="text-[10px] uppercase text-slate-400">
                          Fixed Date
                        </p>
                        <p className="font-bold text-white">
                          {CONVOCATION_DATE}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />
                      <div>
                        <p className="text-[10px] uppercase text-slate-400">
                          Time Slot
                        </p>
                        <p className="font-bold text-white">
                          {selectedSlot.time}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Perforated Tear Line */}
                <div className="relative flex items-center py-2">
                  <span className="-ml-3 h-6 w-6 rounded-full bg-[#050D1E]" />
                  <div className="mx-2 flex-1 border-t border-dashed border-white/20" />
                  <span className="-mr-3 h-6 w-6 rounded-full bg-[#050D1E]" />
                </div>

                {/* Ticket Stub Barcode Aesthetic */}
                <div className="flex items-center justify-between px-6 pt-2 pb-6">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-sky-300">
                      SLTC Media Unit
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Pay on shoot day • Confirmed via WhatsApp
                    </p>
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex h-8 items-center gap-[2px] opacity-75"
                  >
                    {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1].map((w, idx) => (
                      <span
                        key={idx}
                        className="h-full bg-white"
                        style={{ width: `${w}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
