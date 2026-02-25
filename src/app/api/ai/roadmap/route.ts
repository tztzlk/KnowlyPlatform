import { NextResponse } from "next/server";
import {
  deterministicFallbackReason,
  isAiEnabled,
} from "@/domain/services/fallbackPolicy";

export async function POST() {
  if (!isAiEnabled()) {
    return NextResponse.json(
      {
        error: "AI_DISABLED",
        fallback: deterministicFallbackReason(),
      },
      { status: 501 },
    );
  }

  return NextResponse.json({
    stages: [],
    tasks: [],
    projects: [],
  });
}
