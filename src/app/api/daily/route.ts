import { NextResponse } from "next/server";
import { requireUserId, unauthenticated } from "@/lib/auth/session";
import { getDailyData } from "@/lib/daily";

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return unauthenticated();

  const data = await getDailyData(userId);
  return NextResponse.json(data);
}
