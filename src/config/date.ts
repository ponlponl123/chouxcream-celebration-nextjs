export const celebrationDate = {
  day: 16,
  month: 12,
  hour: 22,
  minute: 50,
  second: 0,
};

export const celebrationDates: Record<number, string> = {
  2025: "2025-12-16T22:50:00+07:00",
  2026: "2026-12-22T22:50:00+07:00",
};

export function getBangkokYear(nowMs = Date.now()): number {
  return Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Bangkok",
      year: "numeric",
    }).format(nowMs),
  );
}

export function getCelebrationDateString(year: number): string {
  return (
    celebrationDates[year] ??
    `${year}-12-${String(celebrationDate.day).padStart(2, "0")}T${String(celebrationDate.hour).padStart(2, "0")}:${String(celebrationDate.minute).padStart(2, "0")}:${String(celebrationDate.second).padStart(2, "0")}+07:00`
  );
}

export function getNextCelebrationDate(nowMs = Date.now()): Date {
  const year = getBangkokYear(nowMs);
  const currentTarget = new Date(getCelebrationDateString(year));

  if (currentTarget.getTime() <= nowMs) {
    return new Date(getCelebrationDateString(year + 1));
  }

  return currentTarget;
}

export const debugDate: typeof celebrationDate = {
  day: 15,
  month: 12,
  hour: 15,
  minute: 34,
  second: 20,
};
