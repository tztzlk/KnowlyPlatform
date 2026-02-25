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
    tags: ["analytical", "structured"],
    explanation: "Mock AI response",
    confidence: 0.62,
  });
}
