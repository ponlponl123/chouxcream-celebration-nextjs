import { NextResponse } from "next/server";

import { recap2026Data } from "@/config/recap-2026";

export async function GET() {
  return NextResponse.json(recap2026Data);
}
