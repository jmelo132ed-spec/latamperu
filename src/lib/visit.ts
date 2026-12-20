export type DeviceInfo = {
  kind: "celular" | "pc";
  icon: string;
  os: string;
};

export function sanitize(value: string, max = 180) {
  return value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}

export function isPublicIp(ip: string) {
  if (!ip) return false;
  if (ip === "127.0.0.1" || ip === "::1") return false;
  if (ip.startsWith("10.") || ip.startsWith("192.168.") || ip.startsWith("127.")) {
    return false;
  }
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)) return false;
  return /^[0-9a-fA-F:.]+$/.test(ip);
}

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const real = request.headers.get("x-real-ip")?.trim();
  return sanitize(forwarded || real || "", 64);
}

export function flagEmoji(countryCode?: string) {
  if (!countryCode || !/^[A-Za-z]{2}$/.test(countryCode)) return "🏳️";
  return [...countryCode.toUpperCase()]
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join("");
}

export function parseDevice(userAgent: string): DeviceInfo {
  const ua = userAgent || "";
  const isIos = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const isMobile = isIos || isAndroid || /Mobile|IEMobile|Opera Mini/i.test(ua);

  let os = "Otro";
  if (isIos) os = "iOS";
  else if (isAndroid) os = "Android";
  else if (/Windows/i.test(ua)) os = "Windows";
  else if (/Mac OS X|Macintosh/i.test(ua)) os = "macOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  return {
    kind: isMobile ? "celular" : "pc",
    icon: isMobile ? "📱" : "💻",
    os,
  };
}

export function isBot(userAgent: string) {
  return /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|preview/i.test(
    userAgent,
  );
}

export async function lookupCountry(ip: string, request: Request) {
  const headerCode =
    request.headers.get("cf-ipcountry") ||
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cloudfront-viewer-country");

  if (headerCode && /^[A-Za-z]{2}$/.test(headerCode) && headerCode !== "XX") {
    return { code: headerCode.toUpperCase(), name: headerCode.toUpperCase() };
  }

  if (!isPublicIp(ip)) {
    return { code: "", name: "No disponible" };
  }

  try {
    const response = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      signal: AbortSignal.timeout(2500),
      cache: "no-store",
    });
    if (!response.ok) return { code: "", name: "No disponible" };
    const data = (await response.json()) as {
      success?: boolean;
      country?: string;
      country_code?: string;
    };
    if (!data.success || !data.country_code) {
      return { code: "", name: "No disponible" };
    }
    return {
      code: data.country_code.toUpperCase(),
      name: sanitize(data.country || data.country_code, 80),
    };
  } catch {
    return { code: "", name: "No disponible" };
  }
}

export function limaTime() {
  return new Intl.DateTimeFormat("es-PE", {
    timeZone: "America/Lima",
    dateStyle: "short",
    timeStyle: "medium",
  }).format(new Date());
}
