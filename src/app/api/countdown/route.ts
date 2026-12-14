import { NextResponse } from "next/server";

import {
  debugDate,
  getBangkokYear,
  getNextCelebrationDate,
} from "@/config/date";
import { dateBuilder } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  const serverNow = Date.now();
  const envTime =
    process.env.COUNTDOWN_TIME || process.env.NEXT_PUBLIC_COUNTDOWN_TIME;

  const target = envTime
    ? new Date(envTime)
    : process.env.NODE_ENV === "development" &&
        process.env.NEXT_PUBLIC_DEBUG_DATE === "true"
      ? dateBuilder(getBangkokYear(serverNow), debugDate)
      : getNextCelebrationDate(serverNow);

  return NextResponse.json(
    {
      targetTime: target.getTime(),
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
