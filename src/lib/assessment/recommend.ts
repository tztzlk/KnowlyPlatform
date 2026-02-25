import type {
  StrengthScores,
  WorkStyleScores,
  InterestSignals,
} from "./test";
import type { TrackSlug } from "./catalog";

export type RecommendInput = {
  strengthScores: StrengthScores;
  workStyleScores: WorkStyleScores;
  interestSignals: InterestSignals;
};

export type TrackForRecommend = {
  id: string;
  slug: TrackSlug;
  name: string;
  weightsJson: Record<string, number>;
  skillsJson: string[];
};

export type RankedTrack = {
  trackId: string;
  slug: TrackSlug;
  name: string;
  fitScore: number;
  why: string[];
  gaps: string[];
};

const MAX_BASE_SCORE = 70;
const MAX_STYLE_BONUS = 20;
const MAX_INTEREST_BONUS = 10;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function recommendTracks(
  input: RecommendInput,
  tracks: TrackForRecommend[],
): RankedTrack[] {
  const { strengthScores, workStyleScores, interestSignals } = input;

  const rawResults = tracks.map((track) => {
    const weights = track.weightsJson;
    const skills = track.skillsJson ?? [];

    // Base score from strengths vs. track weights
    let rawBase = 0;
    const themeContrib: Record<string, number> = {};
    for (const [theme, weight] of Object.entries(weights)) {
      const score = strengthScores[theme as keyof StrengthScores] ?? 0;
      const contrib = (score / 100) * (weight ?? 0);
      rawBase += contrib;
      themeContrib[theme] = contrib;
    }

    // Normalize base into 0..MAX_BASE_SCORE range
    const baseScore = clamp(rawBase * 3, 0, MAX_BASE_SCORE);

    // Style bonuses per track
    let styleBonus = 0;
    const styleWhy: string[] = [];

    const people = workStyleScores.peopleVsSystems ?? 0;
    const abstract = workStyleScores.abstractVsConcrete ?? 0;
    const risk = workStyleScores.riskVsStability ?? 0;
    const speed = workStyleScores.speedVsDepth ?? 0;
    const depth = workStyleScores.speedVsDepth ?? 0;
    const autonomy = workStyleScores.autonomyVsStructure ?? 0;

    switch (track.slug) {
      case "product-management": {
        if (people > 20) {
          styleBonus += 6;
          styleWhy.push("You lean toward people-facing work.");
        }
        if (abstract > 10) {
          styleBonus += 3;
          styleWhy.push("You are comfortable with abstract problem framing.");
        }
        if (autonomy > 0) {
          styleBonus += 2;
          styleWhy.push("You enjoy autonomy in how you work.");
        }
        break;
      }
      case "backend-engineering":
      case "data-engineering":
      case "devops-sre":
      case "cybersecurity-blue-team": {
        if (people < -10) {
          styleBonus += 4;
          styleWhy.push("You lean toward systems-focused work.");
        }
        if (depth < -10) {
          styleBonus += 4;
          styleWhy.push("You prefer depth over speed, which fits systems work.");
        }
        if (risk < 0) {
          styleBonus += 2;
          styleWhy.push("You value stability and reliability.");
        }
        break;
      }
      case "cybersecurity-red-team": {
        if (risk > 20) {
          styleBonus += 6;
          styleWhy.push("You are comfortable with calculated risk.");
        }
        if (autonomy > 0) {
          styleBonus += 3;
          styleWhy.push("You enjoy self-directed exploration.");
        }
        if (depth < -5) {
          styleBonus += 2;
          styleWhy.push("You like going deep into fewer topics.");
        }
        break;
      }
      case "data-analytics": {
        if (people > -10 && people < 40) {
          styleBonus += 3;
          styleWhy.push("You are comfortable being between people and systems.");
        }
        if (abstract > 0) {
          styleBonus += 3;
          styleWhy.push("You like patterns and abstract insights.");
        }
        if (depth < 0) {
          styleBonus += 2;
          styleWhy.push("You are okay with deep dives into data.");
        }
        break;
      }
      case "frontend-engineering": {
        if (people > -20) {
          styleBonus += 3;
          styleWhy.push("You are comfortable considering user-facing work.");
        }
        if ( speed > -10) {
          styleBonus += 3;
          styleWhy.push("You are fine moving at a reasonable pace.");
        }
        break;
      }
      // no default
    }

    styleBonus = clamp(styleBonus, 0, MAX_STYLE_BONUS);

    // Interest bonus (0..MAX_INTEREST_BONUS)
    const rawInterest = interestSignals[
      track.slug as keyof InterestSignals
    ] ?? 0;
    const interestBonus = clamp(rawInterest * 3, 0, MAX_INTEREST_BONUS);

    const rawTotal = baseScore + styleBonus + interestBonus;

    return {
      track,
      rawTotal,
      baseScore,
      styleBonus,
      interestBonus,
      themeContrib,
      styleWhy,
      skills,
    };
  });

  const maxRaw = rawResults.reduce(
    (m, r) => (r.rawTotal > m ? r.rawTotal : m),
    0,
  );

  const ranked: RankedTrack[] = rawResults.map((r) => {
    const fitScore =
      maxRaw > 0 ? Math.round((r.rawTotal / maxRaw) * 100) : 50;

    const themesSorted = Object.entries(r.themeContrib).sort(
      (a, b) => b[1] - a[1],
    );
    const topThemeReasons = themesSorted
      .slice(0, 3)
      .filter(([, v]) => v > 0)
      .map(
        ([theme]) =>
          `Your "${theme}" strength strongly aligns with this track.`,
      );

    const why: string[] = [
      ...topThemeReasons,
      ...r.styleWhy.slice(0, 2),
    ];

    const gaps = r.skills.slice(0, 2).map(
      (skill) =>
        `You can grow in ${skill} — this track will give you structured practice.`,
    );

    return {
      trackId: r.track.id,
      slug: r.track.slug,
      name: r.track.name,
      fitScore: clamp(fitScore, 0, 100),
      why,
      gaps,
    };
  });

  return ranked.sort((a, b) => b.fitScore - a.fitScore);
}

