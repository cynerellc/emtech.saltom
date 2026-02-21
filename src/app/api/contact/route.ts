import { NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  inquiryType: string;
  message: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body: ContactPayload = await request.json();

    const { name, email, inquiryType, message } = body;

    // Validate required fields
    const errors: string[] = [];

    if (!name || !name.trim()) {
      errors.push("Full name is required");
    }

    if (!email || !email.trim()) {
      errors.push("Email address is required");
    } else if (!isValidEmail(email)) {
      errors.push("Invalid email address format");
    }

    if (!inquiryType || !inquiryType.trim()) {
      errors.push("Inquiry type is required");
    }

    if (!message || !message.trim()) {
      errors.push("Message is required");
    }

    if (errors.length > 0) {
      return NextResponse.json(
        { success: false, error: errors.join(", ") },
        { status: 400 }
      );
    }

    // Log the submission (replace with actual email/CRM integration later)
    console.log("--- Contact Form Submission ---");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", body.phone || "N/A");
    console.log("Organization:", body.organization || "N/A");
    console.log("Inquiry Type:", inquiryType);
    console.log("Message:", message);
    console.log("Timestamp:", new Date().toISOString());
    console.log("-------------------------------");

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been received. We will get back to you within one business day.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    );
  }
}
