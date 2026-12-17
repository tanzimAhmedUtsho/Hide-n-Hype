const GTM_CONTAINER_ID = "GTM-TF7XCN3C";
const CONSENT_STORAGE_KEY = "hnh-privacy-consent";

type PrivacyConsent = {
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

let gtmLoaded = false;
let consentDefaultsSet = false;
let metaPixelLoaded = false;
const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;

function getSavedConsent(): PrivacyConsent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PrivacyConsent>;
    return typeof parsed.analytics === "boolean"
      ? { analytics: parsed.analytics, marketing: parsed.marketing === true, updatedAt: String(parsed.updatedAt ?? "") }
      : null;
  } catch {
    return null;
  }
}

export function getPrivacyConsent() {
  return getSavedConsent();
}

function loadMetaPixel() {
  if (metaPixelLoaded || !META_PIXEL_ID) return;
  type PixelStub = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue: unknown[][]; loaded: boolean; version: string; push: (...args: unknown[]) => void; rev: string };
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as PixelStub;
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.push = fbq;
  fbq.rev = "1.0";
  window.fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
  metaPixelLoaded = true;
}

export function trackLead(eventId: string, contentName: string) {
  const consent = getSavedConsent();
  if (consent?.marketing) {
    loadMetaPixel();
    window.fbq?.("track", "Lead", { content_name: contentName }, { eventID: eventId });
  }
  if (consent?.analytics) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "generate_lead", event_id: eventId, content_name: contentName });
  }
}

export function trackRouteView() {
  if (metaPixelLoaded && getSavedConsent()?.marketing) window.fbq?.("track", "PageView");
}

function initializeConsentDefaults() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || ((...args: unknown[]) => window.dataLayer?.push(args));

  if (consentDefaultsSet) return;
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  consentDefaultsSet = true;
}

function loadGoogleTagManager() {
  if (gtmLoaded) return;

  initializeConsentDefaults();
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;
  document.head.appendChild(script);
  gtmLoaded = true;
}

export function initializeAnalyticsConsent() {
  initializeConsentDefaults();

  if (getSavedConsent()?.analytics) {
    window.gtag?.("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    loadGoogleTagManager();
  }
  if (getSavedConsent()?.marketing) loadMetaPixel();
}

function expireGoogleAnalyticsCookies() {
  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const hostname = window.location.hostname;
  const domain = hostname.split(".").length > 1 ? hostname.split(".").slice(-2).join(".") : hostname;

  for (const name of cookieNames) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; SameSite=Lax`;
  }
}

function expireMetaCookies() {
  const hostname = window.location.hostname;
  const domain = hostname.split(".").length > 1 ? hostname.split(".").slice(-2).join(".") : hostname;
  for (const name of ["_fbp", "_fbc"]) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; SameSite=Lax`;
  }
}

export function savePrivacyConsent(analytics: boolean, marketing: boolean) {
  const previousConsent = getSavedConsent();
  const consent = { analytics, marketing, updatedAt: new Date().toISOString() };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // The current page still honors this choice if browser storage is unavailable.
  }

  if (analytics) {
    initializeConsentDefaults();
    window.gtag?.("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    loadGoogleTagManager();
  } else if (previousConsent?.analytics) {
    expireGoogleAnalyticsCookies();
  }

  if (marketing) loadMetaPixel();
  if (previousConsent?.marketing && !marketing) expireMetaCookies();
  if ((previousConsent?.analytics && !analytics) || (previousConsent?.marketing && !marketing)) window.location.reload();

  return consent;
}
