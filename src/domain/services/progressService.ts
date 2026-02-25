type SkillUpdateInput = {
  currentLevel: number;
  difficulty: number;
};

export function computeSkillDelta({ currentLevel, difficulty }: SkillUpdateInput) {
  const base = 2 + difficulty;
  const dampening = Math.max(0.2, (100 - currentLevel) / 100);
  return Math.max(1, Math.round(base * dampening));
}

export function computeConsistency(streakDays: number) {
  return Math.min(100, streakDays * 8);
}
