import { NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { inquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Please check the form and try again.";
    return NextResponse.json({ ok: false, message }, { status: 422 });
  }

  const { fullName, email, phone, preferredService, message } = parsed.data;

  try {
    await db.insert(inquiries).values({
      fullName,
      email,
      phone: phone || null,
      preferredService: preferredService || null,
      message,
    });
  } catch (error) {
    console.error("Failed to store inquiry", error);
    return NextResponse.json(
      { ok: false, message: "Something went wrong on our end. Please try again shortly." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, message: "Thank you — your inquiry has been received." });
}
