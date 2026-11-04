import { buildLeadPayload, parseLead } from "@/lib/lead";

const MAX_BODY_BYTES = 32_000;

const json = (body: unknown, status = 200) => Response.json(body, { status });

/**
 * Receives snapshot submissions.
 * - GHL_WEBHOOK_URL set   → forwards the payload to the GoHighLevel inbound webhook.
 * - GHL_WEBHOOK_URL unset → logs the payload server-side and still returns success.
 * The webhook URL is only read here, on the server; it is never sent to the browser.
 */
export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return json({ ok: false, error: "Request too large." }, 413);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON." }, 400);
  }

  const lead = parseLead(body);

  if (lead.kind === "spam") {
    // Honeypot filled: pretend success, drop silently.
    console.info("[lead] honeypot triggered — submission dropped");
    return json({ ok: true });
  }
  if (lead.kind === "invalid") return json({ ok: false, error: lead.error }, 400);

  const payload = buildLeadPayload(lead);
  const webhook = process.env.GHL_WEBHOOK_URL;

  if (!webhook) {
    console.log("[lead] GHL_WEBHOOK_URL not set — logging payload instead:\n" + JSON.stringify(payload, null, 2));
    return json({ ok: true });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`GHL responded ${res.status}`);
    return json({ ok: true });
  } catch (err) {
    console.error("[lead] forwarding to GHL failed:", err instanceof Error ? err.message : err);
    return json({ ok: false, error: "We couldn't send that right now. Please try again." }, 502);
  }
}
