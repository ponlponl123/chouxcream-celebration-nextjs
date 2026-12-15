import { NextRequest, NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");

  if (forwarded) return forwarded.split(",")[0].trim();

  return req.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  if (rateLimitMap.size > 1000) {
    for (const [key, entry] of rateLimitMap.entries()) {
      if (entry.resetAt <= now) rateLimitMap.delete(key);
    }
  }
  const entry = rateLimitMap.get(ip);

  if (!entry || entry.resetAt <= now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });

    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) return true;
  entry.count += 1;

  return false;
}

function sanitizeText(input: string, maxLen: number): string {
  return input
    .replace(/@(everyone|here)/gi, "@\u200b$1")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
    .trim()
    .slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  const webhookUrl = process.env.DISCORD_FEEDBACK_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      { error: "Feedback webhook is not configured" },
      { status: 503 },
    );
  }

  const origin = req.headers.get("origin");
  const host = req.headers.get("host");

  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  const ip = getClientIp(req);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "ส่งคำติชมบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่" },
      { status: 429 },
    );
  }

  let body: {
    rating?: unknown;
    reasons?: unknown;
    note?: unknown;
    website?: unknown;
    meta?: Record<string, unknown>;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot trap
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const rating = Number(body.rating);

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Invalid rating" }, { status: 400 });
  }

  const reasons = Array.isArray(body.reasons)
    ? body.reasons
        .filter((r): r is string => typeof r === "string")
        .slice(0, 6)
        .map((r) => sanitizeText(r, 60))
        .filter(Boolean)
    : [];

  const note =
    typeof body.note === "string" ? sanitizeText(body.note, 500) : "";

  const m =
    body.meta && typeof body.meta === "object"
      ? body.meta
      : ({} as Record<string, unknown>);
  const fmtMs = (v: unknown) => {
    const ms = Number(v);

    if (!Number.isFinite(ms) || ms < 0) return "-";
    const s = Math.floor(ms / 1000);

    return s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`;
  };
  const str = (v: unknown, max = 120) =>
    typeof v === "string" ? sanitizeText(v, max) || "-" : "-";
  const pathHistory = Array.isArray(m.pathHistory)
    ? m.pathHistory
        .filter((p): p is string => typeof p === "string")
        .slice(-15)
        .map((p) => sanitizeText(p, 80))
        .join(" → ")
    : "-";
  const userAgent = sanitizeText(req.headers.get("user-agent") ?? "-", 200);

  const stars = "⭐".repeat(rating) + "☆".repeat(5 - rating);
  const colorMap: Record<number, number> = {
    1: 0xf43f5e,
    2: 0xf97316,
    3: 0xa1a1aa,
    4: 0x0ea5e9,
    5: 0x10b981,
  };

  const discordPayload = {
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: "📬 ChouxCream Recap 2026 — Feedback",
        color: colorMap[rating] ?? 0xf59e0b,
        fields: [
          { name: "คะแนน", value: `${stars} (${rating}/5)`, inline: true },
          {
            name: "หัวข้อที่เลือก",
            value: reasons.length > 0 ? reasons.join(", ") : "-",
            inline: false,
          },
          {
            name: "ข้อเสนอแนะเพิ่มเติม",
            value: note || "-",
            inline: false,
          },
        ],
        timestamp: new Date().toISOString(),
      },
      {
        title: "🖥️ Client & Session Telemetry",
        color: 0x3f3f46,
        fields: [
          { name: "IP", value: sanitizeText(ip, 64), inline: true },
          { name: "Pathname", value: str(m.pathname, 100), inline: true },
          {
            name: "Time (Site / Page)",
            value: `${fmtMs(m.siteDurationMs)} / ${fmtMs(m.pageDurationMs)}`,
            inline: true,
          },
          { name: "Path History", value: pathHistory || "-", inline: false },
          {
            name: "CPU / RAM",
            value: `${m.cpuCores ?? "-"} cores / ${m.ramGb ?? "-"} GB`,
            inline: true,
          },
          {
            name: "Screen / Viewport",
            value: `${str(m.screen, 40)} / ${str(m.viewport, 40)}`,
            inline: true,
          },
          {
            name: "Lang / TZ",
            value: `${str(m.language, 20)} / ${str(m.timezone, 50)}`,
            inline: true,
          },
          { name: "GPU", value: str(m.gpu, 150), inline: false },
          { name: "User-Agent", value: userAgent, inline: false },
        ],
      },
    ],
  };

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(discordPayload),
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "ไม่สามารถส่งคำติชมได้ในขณะนี้" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
