export async function verifyTurnstileToken(opts: {
  token: unknown;
  expectedActions: string[];
  remoteip?: string;
}): Promise<boolean> {
  const secret = (process.env.TURNSTILE_SECRET || "").trim();
  const rawHostnames = (
    process.env.TURNSTILE_HOSTNAMES ||
    (process.env.NODE_ENV === "production" ? "www.quantalabs.cc,quantalabs.cc" : "")
  ).trim();
  const expectedHostnames = new Set(
    rawHostnames
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean)
  );

  if (
    !secret ||
    expectedHostnames.size === 0 ||
    typeof opts.token !== "string" ||
    opts.token.length === 0 ||
    opts.token.length > 2048
  ) {
    return false;
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: opts.token,
      ...(opts.remoteip ? { remoteip: opts.remoteip } : {}),
    });

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body,
    });
    if (!res.ok) return false;
    const result = (await res.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
    };
    return (
      result.success === true &&
      typeof result.action === "string" &&
      opts.expectedActions.includes(result.action) &&
      typeof result.hostname === "string" &&
      expectedHostnames.has(result.hostname)
    );
  } catch {
    return false;
  }
}
