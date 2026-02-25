"use client";

import { useMemo, useState } from "react";
import {
  INTEREST_QUESTIONS,
  STRENGTH_QUESTIONS,
  WORK_STYLE_QUESTIONS,
  computeInterestSignals,
  computeStrengthScores,
  computeWorkStyleScores,
  type InterestAnswers,
  type StrengthAnswers,
  type WorkStyleAnswers,
} from "@/lib/assessment/test";
import { TRACKS } from "@/lib/assessment/tracks.seed";
import { recommendTracks } from "@/lib/assessment/recommend";

export function OnboardingForm() {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [directionNote, setDirectionNote] = useState("");
  const [strengthAnswers, setStrengthAnswers] = useState<StrengthAnswers>({});
  const [workStyleAnswers, setWorkStyleAnswers] = useState<WorkStyleAnswers>(
    {},
  );
  const [interestAnswers, setInterestAnswers] = useState<InterestAnswers>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [chosenTrackId, setChosenTrackId] = useState<string | null>(null);

  const { scores: strengthScores, topThemes } = useMemo(
    () => computeStrengthScores(strengthAnswers),
    [strengthAnswers],
  );
  const workStyleScores = useMemo(
    () => computeWorkStyleScores(workStyleAnswers),
    [workStyleAnswers],
  );
  const interestSignals = useMemo(
    () => computeInterestSignals(interestAnswers),
    [interestAnswers],
  );

  const rankedTracks = useMemo(
    () =>
      recommendTracks(
        { strengthScores, workStyleScores, interestSignals },
        TRACKS.map((t) => ({
          id: t.slug,
          slug: t.slug,
          name: t.name,
          weightsJson: t.weights,
          skillsJson: t.skills,
        })),
      ),
    [strengthScores, workStyleScores, interestSignals],
  );

  const top3 = rankedTracks.slice(0, 3);

  function ensureStepValid(nextStep: number): boolean {
    if (nextStep === 2) {
      return true;
    }
    if (nextStep === 3) {
      const allAnswered = STRENGTH_QUESTIONS.every((q) => strengthAnswers[q.id]);
      if (!allAnswered) {
        setError("Please answer all strength questions to continue.");
        return false;
      }
      return true;
    }
    if (nextStep === 4) {
      const allAnswered = WORK_STYLE_QUESTIONS.every(
        (q) => workStyleAnswers[q.id],
      );
      if (!allAnswered) {
        setError("Please answer all work style questions to continue.");
        return false;
      }
      return true;
    }
    if (nextStep === 5) {
      const allAnswered = INTEREST_QUESTIONS.every(
        (q) => interestAnswers[q.id],
      );
      if (!allAnswered) {
        setError("Please choose one option for each interest question.");
        return false;
      }
      return true;
    }
    return true;
  }

  function goNext() {
    setError(null);
    const target = (step + 1) as typeof step;
    if (!ensureStepValid(target)) return;
    setStep(target);
  }

  async function finish() {
    if (!chosenTrackId) {
      setError("Choose a track to continue.");
      return;
    }
    const chosen = top3.find((t) => t.trackId === chosenTrackId);
    if (!chosen) {
      setError("Selected track is not in top recommendations.");
      return;
    }

    setLoading(true);
    setError(null);

    const payload = {
      strengthScores,
      topThemes,
      workStyleScores,
      interestSignals,
      recommendedTracks: top3.map((t) => ({
        trackId: t.trackId,
        slug: t.slug,
        fitScore: t.fitScore,
      })),
      chosenTrackId,
      directionNote: directionNote.trim() || null,
    };

    try {
      const res = await fetch("/api/assessment/finish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const text = await res.text();
      let data: { ok?: boolean; message?: string } = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        // non-JSON response
      }
      if (process.env.NODE_ENV === "development") {
        // eslint-disable-next-line no-console
        console.error("[assessment/finish] response", res.status, text || "(empty)");
      }
      setLoading(false);
      if (!res.ok || data?.ok !== true) {
        const serverMessage =
          typeof data?.message === "string"
            ? data.message
            : (data as { error?: string })?.error;
        setError(
          serverMessage || text || "Failed to save assessment and roadmap. Please try again in a moment.",
        );
        return;
      }
      window.location.href = "/dashboard";
    } catch {
      setLoading(false);
      setError(
        "Network error while saving assessment. Please check your connection and retry.",
      );
    }
  }

  return (
    <div className="space-y-6 rounded-lg border border-border bg-card p-6 text-card-foreground">
      <h1 className="text-2xl font-semibold">
        Knowly Direction Test (Student)
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        Step {step} of 6
      </p>

      {step === 1 && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            We&apos;ll use this test to understand your strengths, work style,
            and interests, then recommend IT tracks that fit you best.
          </p>
          <label className="block text-sm font-medium">
            Optional note about your current direction
          </label>
          <textarea
            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            rows={3}
            value={directionNote}
            onChange={(e) => setDirectionNote(e.target.value)}
            placeholder="e.g. I'm torn between backend and security, I like systems but also enjoy helping people."
          />
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Strengths — rate how much each statement sounds like you (1 = not
            at all, 5 = very much).
          </p>
          <div className="space-y-3">
            {STRENGTH_QUESTIONS.map((q) => (
              <div
                key={q.id}
                className="rounded-md border border-zinc-200 p-3 text-sm dark:border-zinc-700"
              >
                <p className="mb-2">{q.prompt}</p>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((v) => (
                    <button
                      key={v}
                      type="button"
                      className={`h-8 w-8 rounded-full border text-xs font-medium ${
                        strengthAnswers[q.id] === v
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : "border-zinc-300 text-zinc-600 hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-200"
                      }`}
                      onClick={() =>
                        setStrengthAnswers((prev) => ({
                          ...prev,
                          [q.id]: v as 1 | 2 | 3 | 4 | 5,
                        }))
                      }
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Work style — how do you prefer to work? (1 = strongly disagree, 5
            = strongly agree)
          </p>
          <div className="space-y-3">
            {WORK_STYLE_QUESTIONS.map((q) => (
              <div
                key={q.id}
                className="rounded-md border border-zinc-200 p-3 text-sm dark:border-zinc-700"
              >
                <p className="mb-2">{q.prompt}</p>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((v) => (
                    <button
                      key={v}
                      type="button"
                      className={`h-8 w-8 rounded-full border text-xs font-medium ${
                        workStyleAnswers[q.id] === v
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : "border-zinc-300 text-zinc-600 hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-200"
                      }`}
                      onClick={() =>
                        setWorkStyleAnswers((prev) => ({
                          ...prev,
                          [q.id]: v as 1 | 2 | 3 | 4 | 5,
                        }))
                      }
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Interests — pick the option that feels closest to you right now
            for each question.
          </p>
          <div className="space-y-4">
            {INTEREST_QUESTIONS.map((q) => (
              <div
                key={q.id}
                className="rounded-md border border-zinc-200 p-3 text-sm dark:border-zinc-700"
              >
                <p className="mb-3">{q.prompt}</p>
                <div className="flex flex-col gap-2">
                  {q.options.map((opt) => {
                    const selected = interestAnswers[q.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`rounded-md border px-3 py-2 text-left text-sm ${
                          selected
                            ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                            : "border-zinc-300 text-zinc-700 hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-200"
                        }`}
                        onClick={() =>
                          setInterestAnswers((prev) => ({
                            ...prev,
                            [q.id]: opt.id,
                          }))
                        }
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Based on your strengths, work style, and interests, these tracks
            look like the best fit for you.
          </p>
          <div className="space-y-3">
            {top3.map((t) => {
              const selected = chosenTrackId === t.trackId;
              return (
                <button
                  key={t.trackId}
                  type="button"
                  onClick={() => setChosenTrackId(t.trackId)}
                  className={`w-full rounded-lg border p-4 text-left text-sm transition ${
                    selected
                      ? "border-emerald-500 bg-emerald-500/10"
                      : "border-zinc-200 hover:border-zinc-400 dark:border-zinc-700 dark:hover:border-zinc-500"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        Fit score: {t.fitScore} / 100
                      </p>
                    </div>
                    <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
                      {t.slug}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-zinc-600 dark:text-zinc-300">
                    {t.why.slice(0, 3).map((reason, idx) => (
                      <li key={idx}>{reason}</li>
                    ))}
                  </ul>
                  {t.gaps.length > 0 && (
                    <p className="mt-2 text-xs text-zinc-500">
                      Focus areas: {t.gaps.join(" ")}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 6 && (
        <div className="space-y-3">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            We&apos;ll now create your roadmap, tasks, and projects for your
            chosen track. You can always review and adjust later, but the
            direction will stay consistent with this track.
          </p>
        </div>
      )}

      {error ? <p className="text-sm text-red-500">{error}</p> : null}

      <div className="flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-zinc-700">
        <button
          type="button"
          className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700"
          onClick={() => {
            setStep((s) => (s > 1 ? ((s - 1) as typeof step) : s));
            setError(null);
          }}
        >
          Back
        </button>
        {step < 6 ? (
          <button
            type="button"
            className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
            onClick={goNext}
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
            onClick={finish}
            disabled={loading}
          >
            {loading ? "Saving..." : "Choose this track"}
          </button>
        )}
      </div>
    </div>
  );
}
