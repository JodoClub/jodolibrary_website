import { NextRequest, NextResponse } from "next/server";

const DEFAULT_WEBHOOK =
  "https://script.google.com/macros/s/AKfycbwRXbsdAonmXKZ6VcUfJc9WK7hLUyz82jTXUV7SjNVFGxyd_EQLXfPl6o-PGlPVc20L/exec";

function isTrustedRedirect(urlString: string): boolean {
  try {
    const uri = new URL(urlString);
    if (uri.protocol !== "https:") return false;
    const host = uri.hostname.toLowerCase();
    return (
      host === "script.google.com" ||
      host === "script.googleusercontent.com" ||
      host.endsWith(".googleusercontent.com")
    );
  } catch {
    return false;
  }
}

function limit(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  const trimmed = v.trim();
  return trimmed.length > max ? trimmed.slice(0, max) : trimmed;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    // Basic honeypot anti-spam check
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ success: true, message: "Enquiry received." });
    }

    const fullName = limit(body.fullName, 100);
    const userType = limit(body.userType, 40) || "Library Owner";
    const enquiryType = limit(body.enquiryType, 60) || "List Your Library";
    const mobile = limit(body.mobile, 20).replace(/\D/g, "");
    const email = limit(body.email, 120);
    const address = limit(body.address, 300);
    const message = limit(body.message, 1500);

    if (fullName.length < 2) {
      return NextResponse.json(
        { success: false, message: "Please enter your full name." },
        { status: 400 },
      );
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 },
      );
    }
    if (address.length < 3) {
      return NextResponse.json(
        { success: false, message: "Please enter your library area or city." },
        { status: 400 },
      );
    }

    const now = new Date();
    const dateTime = now.toISOString().replace("T", " ").slice(0, 19);
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim() || DEFAULT_WEBHOOK;
    const webhookSecret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim() || "";

    const payload: Record<string, string> = {
      dateTime,
      fullName,
      name: fullName,
      userType,
      enquiryType,
      mobile,
      phone: mobile,
      whatsapp: mobile,
      email,
      address,
      city: address,
      message: message || `Website enquiry (${enquiryType}) from ${fullName}`,
      enquiryMessage: message || `Website enquiry (${enquiryType}) from ${fullName}`,
      source: "www.jodolibrary.in",
    };

    if (webhookSecret) {
      payload.secret = webhookSecret;
    }

    let response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
    });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location || !isTrustedRedirect(location)) {
        return NextResponse.json(
          { success: false, message: "Enquiry service redirect validation failed." },
          { status: 502 },
        );
      }
      response = await fetch(location, {
        method: "GET",
        signal: AbortSignal.timeout(15000),
      });
    }

    if (response.ok) {
      return NextResponse.json({
        success: true,
        message: "Enquiry submitted! Our onboarding team will reach out shortly.",
      });
    }

    return NextResponse.json(
      { success: false, message: "Could not reach enquiry service. Please try again." },
      { status: 502 },
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid enquiry request. Please check your details." },
      { status: 400 },
    );
  }
}
