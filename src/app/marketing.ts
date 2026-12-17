import { getPrivacyConsent, trackLead } from "./analytics";

function readCookie(name: string) {
  const prefix = `${name}=`;
  const part = document.cookie.split(";").map((value) => value.trim()).find((value) => value.startsWith(prefix));
  return part ? decodeURIComponent(part.slice(prefix.length)) : "";
}

export function createLeadTrackingPayload(contentName: string) {
  const eventId = typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const consent = getPrivacyConsent();
  const eventUrl = new URL(window.location.href);
  const clickId = eventUrl.searchParams.get("fbclid");
  for (const key of [...eventUrl.searchParams.keys()]) {
    if (!key.startsWith("utm_") && key !== "fbclid") eventUrl.searchParams.delete(key);
  }
  const fbc = readCookie("_fbc") || (consent?.marketing && clickId ? `fb.1.${Date.now()}.${clickId}` : "");
  return {
    eventId,
    marketingConsent: Boolean(consent?.marketing),
    eventSourceUrl: eventUrl.toString(),
    fbp: readCookie("_fbp"),
    fbc,
    contentName,
  };
}

export function completeLeadTracking(eventId: string, contentName: string) {
  trackLead(eventId, contentName);
}
