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
 * Send a non-blocking email notification via Cloudflare Email Sending (primary)
 * or Resend API (fallback). Logs errors instead of throwing so DB saves still succeed.
 */
export async function sendLeadEmail(opts: {
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}): Promise<void> {
  const to = process.env.NOTIFY_EMAIL || "kishore@quantalabs.cc";
  const fromAddress = (process.env.NOTIFY_FROM_ADDRESS || "noreply@auth.quantacipher.com").trim();
  const fromName = (process.env.NOTIFY_FROM_NAME || "QuantaLabs").trim();

  const cfToken = (process.env.CLOUDFLARE_EMAIL_API_TOKEN || "").trim();
  const cfAccountId = (process.env.CLOUDFLARE_ACCOUNT_ID || "").trim();

  if (cfToken && cfAccountId) {
    try {
      const res = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(cfAccountId)}/email/sending/send`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${cfToken}`,
            "Content-Type": "application/json",
          },
          signal: AbortSignal.timeout(10_000),
          body: JSON.stringify({
            from: { address: fromAddress, name: fromName },
            to: [to],
            subject: opts.subject,
            html: opts.html,
            text: opts.text || opts.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
            ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
          }),
        }
      );

      if (res.ok) return;
      const errText = await res.text().catch(() => "");
      console.error("[notify] Cloudflare Email Sending error:", res.status, errText.slice(0, 180));
    } catch (err) {
      console.error("[notify] Cloudflare Email Sending failed:", err);
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[notify] Neither CLOUDFLARE_EMAIL_API_TOKEN nor RESEND_API_KEY is configured; skipping email.");
    return;
  }

  const from = process.env.NOTIFY_FROM || `${fromName} <${fromAddress}>`;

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
