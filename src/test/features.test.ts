import { describe, expect, it } from "vitest";
import { translateControlledVocabulary } from "@/components/Preferences";
import { warningSigns } from "@/components/site/Emergency";
import { toCsv } from "@/lib/csv";
import { buildIcs } from "@/lib/ics";
import { contractionStats, estimatePregnancy, stageForWeek } from "@/lib/pregnancy";
import { parseVitals } from "@/lib/staff-actions";

describe("pregnancy estimate", () => {
  it("applies Naegele's rule", () => {
    expect(estimatePregnancy("2026-01-01", "2026-03-12")).toMatchObject({
      dueDate: "2026-10-08",
      week: 10,
      dayOfWeek: 0,
    });
  });
  it("shifts for a longer cycle", () => {
    expect(estimatePregnancy("2026-01-01", "2026-03-12", 35)).toMatchObject({
      dueDate: "2026-10-15",
      week: 9,
    });
  });
  it("rejects future, ancient and impossible dates", () => {
    expect(estimatePregnancy("2026-04-01", "2026-03-01")).toBeNull();
    expect(estimatePregnancy("2024-01-01", "2026-03-01")).toBeNull();
    expect(estimatePregnancy("2026-02-31", "2026-03-10")).toBeNull();
  });
  it("picks the stage that covers a week", () => {
    expect(stageForWeek(1).from).toBe(4);
    expect(stageForWeek(27).from).toBe(24);
    expect(stageForWeek(42).from).toBe(40);
  });
});

describe("contraction timing", () => {
  const series = (gapMin: number, seconds: number, n = 7) =>
    Array.from({ length: n }, (_, i) => ({
      start: i * gapMin * 60_000,
      end: i * gapMin * 60_000 + seconds * 1000,
    }));
  it("flags close, long, sustained contractions", () => {
    expect(contractionStats(series(5, 60))).toMatchObject({
      interval: 300,
      duration: 60,
      active: true,
    });
  });
  it("does not flag far-apart or brief ones", () => {
    expect(contractionStats(series(10, 60))?.active).toBe(false);
    expect(contractionStats(series(5, 20))?.active).toBe(false);
    expect(contractionStats([])).toBeNull();
  });
});

describe("staff input and exports", () => {
  it("validates vitals", () => {
    expect(parseVitals({ bp: "120/80", pulse: "82", temp: "", weight: "" })).toEqual({
      values: { bp: "120/80", pulse: 82 },
    });
    expect(parseVitals({ bp: "80/120", pulse: "", temp: "", weight: "" })).toHaveProperty("error");
    expect(parseVitals({ bp: "", pulse: "", temp: "99", weight: "" })).toHaveProperty("error");
    expect(parseVitals({ bp: "", pulse: "", temp: "", weight: "" })).toHaveProperty("error");
  });
  it("escapes CSV and blocks formulas", () => {
    expect(toCsv(["a"], [['x,"y"'], ["=1+1"], [-5]])).toBe('a\r\n"x,""y"""\r\n\'=1+1\r\n-5');
  });
  it("builds a calendar event", () => {
    const ics = buildIcs({ title: "A, B", start: new Date("2026-01-02T10:00:00Z"), minutes: 30 });
    expect(ics).toContain("DTSTART:20260102T100000Z");
    expect(ics).toContain("DTEND:20260102T103000Z");
    expect(ics).toContain("SUMMARY:A\\, B");
  });
  it("translates every warning sign", () => {
    for (const s of warningSigns) expect(translateControlledVocabulary(s, "en")).not.toBe(s);
  });
});
