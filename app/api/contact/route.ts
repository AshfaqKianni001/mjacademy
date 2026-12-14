import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  course?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const course = body.course?.trim() ?? "General Inquiry";
    const message = body.message?.trim() ?? "";

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Name, phone/WhatsApp number, and message are required." },
        { status: 400 }
      );
    }

    // TODO: Plug in email delivery (e.g., Resend / Nodemailer) or Google Sheets Apps Script webhook here.
    // Example:
    // await fetch(process.env.CONTACT_WEBHOOK_URL!, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ name, phone, email, course, message, createdAt: new Date().toISOString() }),
    // });

    console.info("[MJ Forces Contact Submission]", {
      name,
      phone,
      email,
      course,
      messageLength: message.length,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Your inquiry has been received. Our team in Karak will contact you shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}

