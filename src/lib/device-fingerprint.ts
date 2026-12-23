const DEVICE_ID_STORAGE_KEY = "fpi_device_uid_v1";

function fallbackHash(input: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const combined =
    (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(16, "0");
  return `${combined}${combined}`;
}

function getOrCreateDeviceUid(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (existing && existing.length >= 16) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
    localStorage.setItem(DEVICE_ID_STORAGE_KEY, generated);
    return generated;
  } catch {
    return "ephemeral-device";
  }
}

export async function getDeviceFingerprintHash(): Promise<string> {
  if (typeof window === "undefined") {
    return "ssr-unavailable-device";
  }

  const uid = getOrCreateDeviceUid();
  const signals = [
    uid,
    navigator.userAgent || "",
    navigator.platform || "",
    String(navigator.hardwareConcurrency || 0),
    `${window.screen?.width || 0}x${window.screen?.height || 0}`,
    Intl.DateTimeFormat().resolvedOptions().timeZone || "",
  ].join("|");

  try {
    if (window.crypto?.subtle) {
      const encoded = new TextEncoder().encode(signals);
      const digest = await window.crypto.subtle.digest("SHA-256", encoded);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
  } catch {
    // Fallback below if subtle crypto is unavailable on non-HTTPS local origin
  }

  return fallbackHash(signals);
}
