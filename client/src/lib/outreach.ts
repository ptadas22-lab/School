// Public contact configuration; number supplied by the website owner.
export const WHATSAPP_NUMBER = "918356984678";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello HopeHeart, I’d like to learn about a 15-minute school demo.")}`;
export const HOPEBUDDY =
  "/manus-storage/async-images/1RCKz3rFF0kzSCxZSX4Pps/image-1.webp";
export const FAMILY_ILLUSTRATION = "/images/hopeheart-family.webp";
const SOURCE_KEY = "hopeheart_utm_source_v1";
const SOURCE_MAX_AGE = 90 * 24 * 60 * 60 * 1000;

function sanitizeSource(value: string | null): string | null {
  const source = value
    ?.trim()
    .toLowerCase()
    .slice(0, 80)
    .replace(/[^a-z0-9_-]/g, "");
  return source || null;
}

export function getAttributionSource(): string {
  if (typeof window === "undefined") return "direct";
  const incoming = sanitizeSource(
    new URLSearchParams(window.location.search).get("utm_source")
  );
  try {
    if (incoming) {
      window.localStorage.setItem(
        SOURCE_KEY,
        JSON.stringify({ value: incoming, savedAt: Date.now() })
      );
      return incoming;
    }
    const stored = window.localStorage.getItem(SOURCE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as {
        value?: unknown;
        savedAt?: unknown;
      };
      if (
        typeof parsed.value === "string" &&
        typeof parsed.savedAt === "number" &&
        Date.now() - parsed.savedAt <= SOURCE_MAX_AGE
      ) {
        return sanitizeSource(parsed.value) || "direct";
      }
      window.localStorage.removeItem(SOURCE_KEY);
    }
    return "direct";
  } catch {
    return incoming || "direct";
  }
}

export function currentPublicPath(): string {
  if (typeof window === "undefined") return "/";
  const path = window.location.pathname;
  return ["/", "/schools", "/parents", "/privacy"].includes(path) ? path : "/";
}

export function attributedHref(path: string): string {
  const source = getAttributionSource();
  if (source === "direct") return path;
  const [base, hash] = path.split("#");
  const separator = base.includes("?") ? "&" : "?";
  return `${base}${separator}utm_source=${encodeURIComponent(source)}${hash ? `#${hash}` : ""}`;
}

export function trackOutreachEvent(
  type: "page_view" | "button_click",
  label?: string
) {
  if (
    typeof window === "undefined" ||
    window.location.pathname.startsWith("/admin")
  )
    return;
  const body = JSON.stringify({
    type,
    path: currentPublicPath(),
    source: getAttributionSource(),
    label: label || "",
  });
  void fetch("/api/analytics/event", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => undefined);
}
