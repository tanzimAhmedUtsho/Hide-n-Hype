import { createHash } from "node:crypto";

type MetaLeadInput = {
  eventId?: string;
  marketingConsent?: boolean;
  eventSourceUrl?: string;
  fbp?: string;
  fbc?: string;
  contentName?: string;
  email?: string;
  phone?: string;
};

function hash(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function normalizedPhone(value: string) {
  return value.replace(/[^\d+]/g, "").replace(/^\+/, "");
}

export async function sendMetaLeadEvent(input: MetaLeadInput, request: Request) {
  const pixelId = process.env.META_PIXEL_ID?.trim();
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!input.marketingConsent || !pixelId || !accessToken || !input.eventId) return;

  const origin = request.headers.get("origin");
  let eventSourceUrl = origin || "";
  try {
    const candidate = new URL(input.eventSourceUrl || "");
    if (origin && candidate.origin === new URL(origin).origin) eventSourceUrl = candidate.toString();
  } catch { /* Use the validated request origin when the browser URL is unavailable. */ }

  const userData: Record<string, unknown> = {};
  const email = input.email?.trim().toLowerCase();
  const phone = input.phone ? normalizedPhone(input.phone) : "";
  if (email) userData.em = [hash(email)];
  if (phone) userData.ph = [hash(phone)];
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const userAgent = request.headers.get("user-agent");
  if (ip) userData.client_ip_address = ip;
  if (userAgent) userData.client_user_agent = userAgent;
  if (input.fbp) userData.fbp = input.fbp.slice(0, 200);
  if (input.fbc) userData.fbc = input.fbc.slice(0, 200);

  const apiVersion = process.env.META_GRAPH_API_VERSION?.trim() || "v25.0";
  const response = await fetch(`https://graph.facebook.com/${apiVersion}/${encodeURIComponent(pixelId)}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      access_token: accessToken,
      data: JSON.stringify([{
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        action_source: "website",
        event_source_url: eventSourceUrl,
        user_data: userData,
        custom_data: input.contentName ? { content_name: input.contentName.slice(0, 200) } : undefined,
      }]),
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Meta CAPI returned ${response.status}`);
}
