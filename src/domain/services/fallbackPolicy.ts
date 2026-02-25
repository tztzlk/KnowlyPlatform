export function isAiEnabled() {
  return process.env.ENABLE_AI === "true";
}

export function deterministicFallbackReason() {
  return {
    mode: "deterministic",
    note: "AI is disabled. Platform relies on deterministic progress logic.",
  };
}
