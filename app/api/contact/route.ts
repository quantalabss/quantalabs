import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";
import Workshop from "@/models/Workshop";
import DeveloperProgram from "@/models/DeveloperProgram";
import { escapeHtml, sendLeadEmail } from "@/lib/notify";
import { verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, company, email, topic, message, turnstileToken } = body;

    const remoteip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;
    const verified = await verifyTurnstileToken({
      token: turnstileToken,
      expectedActions: ["contact", "developer_program", "workshops"],
      remoteip,
    });
    if (!verified) {
      return NextResponse.json(
        { error: "Bot verification failed. Please complete the Turnstile check and try again." },
        { status: 403 }
      );
    }

    if (!name || !email || !topic || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    let newContact: unknown = null;
    try {
      await dbConnect();
      const topicLower = String(topic).toLowerCase();
      if (topicLower.includes("workshop")) {
        newContact = await Workshop.create({
          name,
          affiliation: company,
          email,
          topic,
          message,
        });
      } else if (topicLower.includes("developer")) {
        newContact = await DeveloperProgram.create({
          name,
          company,
          email,
          topic,
          message,
        });
      } else {
        newContact = await Contact.create({
          name,
          company,
          email,
          topic,
          message,
        });
      }
    } catch (dbErr) {
      console.error("[api/contact] DB save skipped:", dbErr);
    }

    await sendLeadEmail({
      subject: `[QuantaLabs] ${topic} from ${name}${company ? ` (${company})` : ""}`,
      replyTo: email,
      html: `
        <h2>New Website Inquiry (quantalabs.cc)</h2>
        <p><strong>Name:</strong> ${escapeHtml(String(name))}</p>
        <p><strong>Company:</strong> ${escapeHtml(String(company || "—"))}</p>
        <p><strong>Email:</strong> ${escapeHtml(String(email))}</p>
        <p><strong>Topic:</strong> ${escapeHtml(String(topic))}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(String(message)).replace(/\n/g, "<br/>")}</p>
      `,
    });

    return NextResponse.json({ success: true, data: newContact }, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating contact:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
