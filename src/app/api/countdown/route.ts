import { NextRequest, NextResponse } from "next/server";

import { getCountdownTargetMs } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: NextRequest) {
  const serverNow = Date.now();
  const unlockKey = process.env.DEBUG_UNLOCK_RECAP_COUNTDOWN_KEY;
  const queryKey = req.nextUrl.searchParams.get(
    "DEBUG_UNLOCK_RECAP_COUNTDOWN_KEY",
  );
  const isUnlocked = Boolean(unlockKey && queryKey && queryKey === unlockKey);

  const envTime =
    process.env.COUNTDOWN_TIME || process.env.NEXT_PUBLIC_COUNTDOWN_TIME;
  const targetTime = isUnlocked
    ? serverNow + 15_000
    : getCountdownTargetMs(serverNow, envTime);

  return NextResponse.json(
    {
      targetTime,
      serverNow,
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        Pragma: "no-cache",
        "CDN-Cache-Control": "no-store",
      },
    },
  );
}
