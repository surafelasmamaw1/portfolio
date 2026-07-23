import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import prisma from "@/lib/prisma";

const TO_EMAIL = "sura0fel@gmail.com";

export async function POST(req: NextRequest) {
  try {
    console.log("=== Contact form submission received ===");
    const body = await req.json();
    console.log("Request body:", JSON.stringify(body, null, 2));
    
    const { name, email, subject, message } = body;

    // Server-side validation
    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      console.log("Validation failed: missing fields");
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      console.log("Validation failed: invalid email");
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }
    if (message.trim().length < 10) {
      console.log("Validation failed: message too short");
      return NextResponse.json({ error: "Message must be at least 10 characters." }, { status: 400 });
    }

    // Save submission to Prisma first
    console.log("Saving to Prisma...");
    await prisma.contactSubmission.create({
      data: {
        name,
        email,
        message: `${subject}\n\n${message}`, // Combine subject and message for storage
      },
    });
    console.log("Saved to Prisma successfully");

    // Send email via Resend if API key is available
    if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "your_resend_api_key_here") {
      console.log("Attempting to send email via Resend...");
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: TO_EMAIL,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f9f9f9; border-radius: 12px;">
            <h2 style="color: #1a1a1a; margin-bottom: 4px;">New message from your portfolio</h2>
            <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 16px 0;" />
            <p style="margin: 8px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p style="margin: 8px 0;"><strong>Subject:</strong> ${subject}</p>
            <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 16px 0;" />
            <p style="margin: 8px 0; white-space: pre-wrap;"><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>
            <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 16px 0;" />
            <p style="color: #888; font-size: 12px;">Sent from your portfolio contact form.</p>
          </div>
        `,
      });

      if (error) {
        console.error("Resend error:", JSON.stringify(error, null, 2));
        // Still return success since the submission is saved
        return NextResponse.json({ 
          success: true, 
          warning: "Submission saved, but email not sent (check Resend setup)" 
        });
      }
      console.log("Email sent successfully via Resend");
    } else {
      console.log("RESEND_API_KEY not set - skipping email send, but saving submission");
    }

    console.log("=== Contact form submission successful ===");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("=== Contact API ERROR ===");
    console.error(err);
    return NextResponse.json({ error: "Server error. Please try again." }, { status: 500 });
  }
}
