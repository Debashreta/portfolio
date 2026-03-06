// app/api/contact/route.ts
// Place this file at: app/api/contact/route.ts

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    // Basic validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    // Create transporter using Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,   // your Gmail address
        pass: process.env.GMAIL_PASS,   // Gmail App Password (not your login password)
      },
    });

    // Mail options — sends FROM you TO you
    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER, // sends to yourself
      replyTo: email,             // so you can reply directly to the visitor
      subject: `[Portfolio] ${subject}`,
      html: `
        <div style="font-family: 'Courier New', monospace; background: #0a0a0f; color: #e0e0f0; padding: 40px; border-radius: 4px; max-width: 600px;">
          <div style="border-left: 3px solid #c8a96e; padding-left: 20px; margin-bottom: 32px;">
            <h1 style="color: #c8a96e; font-size: 24px; margin: 0 0 4px 0; letter-spacing: 0.1em; text-transform: uppercase;">
              New Message
            </h1>
            <p style="color: #505060; font-size: 11px; margin: 0; letter-spacing: 0.3em; text-transform: uppercase;">
              Via Portfolio Contact Form
            </p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
            <tr>
              <td style="padding: 10px 0; color: #505060; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; width: 100px;">From</td>
              <td style="padding: 10px 0; color: #ffffff; font-size: 14px;">${name}</td>
            </tr>
            <tr style="border-top: 1px solid #1a1a2e;">
              <td style="padding: 10px 0; color: #505060; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase;">Email</td>
              <td style="padding: 10px 0; color: #c8a96e; font-size: 14px;">${email}</td>
            </tr>
            <tr style="border-top: 1px solid #1a1a2e;">
              <td style="padding: 10px 0; color: #505060; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase;">Subject</td>
              <td style="padding: 10px 0; color: #ffffff; font-size: 14px;">${subject}</td>
            </tr>
          </table>

          <div style="background: #10101a; border: 1px solid #1a1a2e; padding: 24px; margin-bottom: 28px;">
            <p style="color: #505060; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; margin: 0 0 14px 0;">Message</p>
            <p style="color: #b0b0c8; font-size: 14px; line-height: 1.8; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>

          <div style="border-top: 1px solid #1a1a2e; padding-top: 20px;">
            <p style="color: #303040; font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; margin: 0;">
              Reply directly to this email to respond to ${name}
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Email sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Nodemailer error:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }
}