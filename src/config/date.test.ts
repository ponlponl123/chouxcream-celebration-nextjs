import { describe, expect, it } from "bun:test";

import {
  getBangkokYear,
  getCelebrationDateString,
  getNextCelebrationDate,
} from "./date";

describe("date config", () => {
  it("resolves Bangkok year across UTC year boundary", () => {
    // 2026-12-31T17:00:00Z is 2027-01-01T00:00:00+07:00 in Bangkok
    const bkkNewYear = new Date("2026-12-31T17:00:00Z").getTime();

    expect(getBangkokYear(bkkNewYear)).toBe(2027);

    // 1 second earlier is still 2026 in Bangkok
    expect(getBangkokYear(bkkNewYear - 1000)).toBe(2026);
  });

  it("returns exact 2025, 2026, and fallback future celebration strings", () => {
    expect(getCelebrationDateString(2025)).toBe("2025-12-16T22:50:00+07:00");
    expect(getCelebrationDateString(2026)).toBe("2026-12-22T22:50:00+07:00");
    expect(getCelebrationDateString(2027)).toBe("2027-12-16T22:50:00+07:00");
  });

  it("rolls over to next year automatically once current year celebration passes", () => {
    const before2026 = new Date("2026-12-14T00:00:00+07:00").getTime();

    expect(getNextCelebrationDate(before2026).toISOString()).toBe(
      new Date("2026-12-22T22:50:00+07:00").toISOString(),
    );

    const exact2026 = new Date("2026-12-22T22:50:00+07:00").getTime();

    expect(getNextCelebrationDate(exact2026).toISOString()).toBe(
      new Date("2027-12-16T22:50:00+07:00").toISOString(),
    );

    const after2026 = new Date("2026-12-23T00:00:00+07:00").getTime();

    expect(getNextCelebrationDate(after2026).toISOString()).toBe(
      new Date("2027-12-16T22:50:00+07:00").toISOString(),
    );

    const after2025 = new Date("2025-12-16T22:50:01+07:00").getTime();

    expect(getNextCelebrationDate(after2025).toISOString()).toBe(
      new Date("2026-12-22T22:50:00+07:00").toISOString(),
    );
  });
});
