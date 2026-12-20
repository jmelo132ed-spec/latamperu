import { NextResponse } from "next/server";
import {
  clientIp,
  flagEmoji,
  isBot,
  limaTime,
  lookupCountry,
  parseDevice,
  sanitize,
} from "@/lib/visit";

const recent = new Map<string, number>();
const hits = new Map<string, { count: number; resetAt: number }>();

function limited(key: string) {
  const now = Date.now();
  const current = hits.get(key);
  if (!current || current.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  current.count += 1;
  return current.count > 20;
}

function duplicated(key: string) {
  const now = Date.now();
  const previous = recent.get(key);
  recent.set(key, now);
  return Boolean(previous && now - previous < 2 * 60 * 1000);
}

async function notifyTelegram(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      disable_web_page_preview: true,
    }),
    signal: AbortSignal.timeout(4000),
  });
}

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.json({ error: "Solicitud no permitida." }, { status: 403 });
  }

  const userAgent = sanitize(request.headers.get("user-agent") || "", 300);
  if (isBot(userAgent)) {
    return NextResponse.json({ ok: true });
  }

  const ip = clientIp(request) || "No disponible";
  if (limited(ip)) {
    return NextResponse.json({ ok: true });
  }

  let path = "/";
  try {
    const body = (await request.json()) as { path?: unknown };
    if (typeof body.path === "string" && body.path.startsWith("/") && !body.path.startsWith("//")) {
      path = sanitize(body.path, 120) || "/";
    }
  } catch {
    path = "/";
  }

  if (duplicated(`${ip}:${path}`)) {
    return NextResponse.json({ ok: true });
  }

  const device = parseDevice(userAgent);
  const country = await lookupCountry(ip, request);
  const flag = flagEmoji(country.code);
  const deviceLabel = device.kind === "celular" ? "Celular" : "PC";

  const text = [
    "Nueva visita a LATAM Perú",
    `${flag} ${country.name}`,
    `IP: ${ip}`,
    `${device.icon} ${deviceLabel} · ${device.os}`,
    `Página: ${path}`,
    `Hora: ${limaTime()} (hora de Lima)`,
  ].join("\n");

  try {
    await notifyTelegram(text);
  } catch {
    // La visita no debe fallar si Telegram no responde.
  }

  return NextResponse.json({ ok: true });
}
