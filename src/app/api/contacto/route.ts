import { NextResponse } from "next/server";

const hits = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

function limited(key: string) {
  const now = Date.now();
  const current = hits.get(key);
  if (!current || current.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  current.count += 1;
  return current.count > 8;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.json({ error: "Solicitud no permitida." }, { status: 403 });
  }

  if (limited(clientKey(request))) {
    return NextResponse.json(
      { error: "Hay demasiados envíos. Espera unos minutos." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "El formulario no es válido." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "El formulario no es válido." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  if (typeof data.company === "string" && data.company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const topic = typeof data.topic === "string" ? data.topic.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ error: "Escribe tu nombre." }, { status: 400 });
  }
  if (!isEmail(email) || email.length > 120) {
    return NextResponse.json({ error: "Escribe un correo válido." }, { status: 400 });
  }
  if (topic.length < 2 || topic.length > 80) {
    return NextResponse.json({ error: "Indica el tema de la consulta." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 1200) {
    return NextResponse.json(
      { error: "El mensaje debe tener entre 10 y 1200 caracteres." },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true });
}
