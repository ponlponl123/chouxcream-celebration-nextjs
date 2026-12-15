import { NextResponse } from "next/server";

import { getCountdownTargetMs } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  const serverNow = Date.now();
  const envTime =
    process.env.COUNTDOWN_TIME || process.env.NEXT_PUBLIC_COUNTDOWN_TIME;
  const targetTime = getCountdownTargetMs(serverNow, envTime);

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
