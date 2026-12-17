/**
 * Escape HTML special characters in user-supplied form fields.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Send a non-blocking email notification via Resend API.
 * Logs errors instead of throwing so database saves still succeed.
 */
export async function sendLeadEmail(opts: {
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[notify] RESEND_API_KEY not set; skipping email notification");
    return;
  }

  const to = process.env.NOTIFY_EMAIL || "kishore@quantalabs.cc";
  const from = process.env.NOTIFY_FROM || "QuantaLabs <contact@quantacipher.com>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: opts.replyTo,
        subject: opts.subject,
        html: opts.html,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("[notify] Resend API error:", res.status, errText);
    }
  } catch (err) {
    console.error("[notify] Failed to send email:", err);
  }
}
