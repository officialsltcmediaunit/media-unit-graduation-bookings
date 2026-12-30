import { NextResponse } from "next/server";
import { CONVOCATION_DATE, GRADUATION_PACKAGES } from "@/data/graduationData";

interface BookingPayload {
  packageId?: string;
  timeSlot?: string;
  fullName?: string;
  studentId?: string;
  faculty?: string;
  phone?: string;
  notes?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as BookingPayload;

    const fullName = body.fullName?.trim() ?? "";
    const studentId = body.studentId?.trim().toUpperCase() ?? "";
    const phone = body.phone?.trim() ?? "";
    const faculty = body.faculty?.trim() ?? "";
    const timeSlot = body.timeSlot?.trim() ?? "";
    const notes = body.notes?.trim() ?? "";

    if (!fullName || !studentId || !phone || !timeSlot) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fill in your full name, Student ID, WhatsApp number, and time slot.",
        },
        { status: 400 }
      );
    }

    const pkg =
      GRADUATION_PACKAGES.find((p) => p.id === body.packageId) ??
      GRADUATION_PACKAGES[1];

    const code = Math.floor(1000 + Math.random() * 9000);
    const bookingId = `SLTC-MU-2027-${code}`;
    const timestamp = new Date().toLocaleString("en-GB", {
      timeZone: "Asia/Colombo",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const rowData = {
      timestamp,
      bookingId,
      fullName,
      studentId,
      faculty,
      phone,
      packageName: pkg.name,
      priceLkr: pkg.priceLkr,
      durationMins: pkg.durationMins,
      convocationDate: CONVOCATION_DATE,
      timeSlot,
      notes,
    };

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();

    if (webhookUrl) {
      const sheetRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(rowData),
        redirect: "follow",
      });

      if (!sheetRes.ok) {
        console.error("Google Sheets webhook error:", sheetRes.status);
        return NextResponse.json(
          {
            ok: false,
            error: "Could not save booking to Google Sheets. Please try again or message us on WhatsApp.",
          },
          { status: 502 }
        );
      }
    } else {
      console.log("[Booking Preview — GOOGLE_SHEETS_WEBHOOK_URL not set]:", rowData);
    }

    return NextResponse.json({
      ok: true,
      savedToSheet: Boolean(webhookUrl),
      booking: rowData,
    });
  } catch (err) {
    console.error("Booking API exception:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected server error while processing booking." },
      { status: 500 }
    );
  }
}
