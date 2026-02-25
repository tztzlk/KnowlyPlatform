type TimelinePoint = {
  date: string;
  value: number;
};

export function toWeeklyCompletionRate(done: number, total: number) {
  if (total <= 0) return 0;
  return Math.round((done / total) * 100);
}

export function normalizeTimeline(points: TimelinePoint[]) {
  return points.sort((a, b) => a.date.localeCompare(b.date));
}
