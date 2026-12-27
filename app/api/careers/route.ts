import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { escapeHtml, sendLeadEmail } from "@/lib/notify";
import { verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const remoteip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;
    const verified = await verifyTurnstileToken({
      token: body.turnstileToken,
      expectedActions: ["careers"],
      remoteip,
    });
    if (!verified) {
      return NextResponse.json(
        { error: "Bot verification failed. Please complete the Turnstile check and try again." },
        { status: 403 }
      );
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const role = String(body.role || "").trim();
    const profileUrl = String(body.profileUrl || "").trim();
    const note = String(body.note || "").trim();

    if (!name || !email || !role || !note) {
      return NextResponse.json(
        { error: "Please fill in your name, email, role, and a short note." },
        { status: 400 }
      );
    }

    let savedId: string | undefined;
    try {
      await dbConnect();
      const saved = await Contact.create({
        name,
        company: profileUrl || undefined,
        email,
        topic: `Career Application: ${role}`,
        message: `Role: ${role}\nProfile / Resume URL: ${profileUrl || "Not provided"}\n\n${note}`,
      });
      savedId = String(saved._id);
    } catch (dbErr) {
      console.error("[api/careers] DB save skipped:", dbErr);
    }

    await sendLeadEmail({
      subject: `[QuantaLabs Careers] ${role} — ${name}`,
      replyTo: email,
      html: `
        <h2>New Career Application (quantalabs.cc/careers)</h2>
        <p><strong>Role:</strong> ${escapeHtml(role)}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Profile / Resume URL:</strong> ${escapeHtml(profileUrl || "Not provided")}</p>
        <hr />
        <p><strong>Note:</strong></p>
        <p>${escapeHtml(note).replace(/\n/g, "<br/>")}</p>
      `,
    });

    return NextResponse.json({ success: true, id: savedId ?? "email-only" }, { status: 201 });
  } catch (error) {
    console.error("[api/careers]", error);
    return NextResponse.json({ error: "Failed to submit application." }, { status: 500 });
  }
}
