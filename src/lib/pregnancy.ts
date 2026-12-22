/**
 * Pure pregnancy date maths and general week-by-week guidance.
 * Awareness content only: the treating doctor's dating scan overrides it.
 */

export const TERM_DAYS = 280;
export const MIN_WEEK = 4;
export const MAX_WEEK = 40;
const DAY_MS = 86_400_000;

export type Bilingual = { ar: string; en: string };

export type PregnancyEstimate = {
  dueDate: string;
  week: number;
  dayOfWeek: number;
  daysLeft: number;
};

function parseDate(date: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return null;
  const time = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  // Reject rollovers such as 2026-02-31.
  return new Date(time).toISOString().slice(0, 10) === date ? time : null;
}

/**
 * Naegele's rule from the first day of the last period, shifted for cycles
 * other than 28 days. Null for invalid, future or implausibly old dates.
 */
export function estimatePregnancy(
  lastPeriod: string,
  today: string,
  cycleDays = 28,
): PregnancyEstimate | null {
  const lmp = parseDate(lastPeriod);
  const now = parseDate(today);
  if (lmp == null || now == null || cycleDays < 21 || cycleDays > 45) return null;
  const elapsed = Math.round((now - lmp) / DAY_MS);
  if (elapsed < 0 || elapsed > 44 * 7) return null;
  const shift = cycleDays - 28;
  const due = lmp + (TERM_DAYS + shift) * DAY_MS;
  const gestational = Math.max(elapsed - shift, 0);
  return {
    dueDate: new Date(due).toISOString().slice(0, 10),
    week: Math.floor(gestational / 7),
    dayOfWeek: gestational % 7,
    daysLeft: Math.round((due - now) / DAY_MS),
  };
}

export const trimesterOf = (week: number): 1 | 2 | 3 => (week <= 13 ? 1 : week <= 27 ? 2 : 3);

export const trimesterName: Record<1 | 2 | 3, Bilingual> = {
  1: { ar: "الثلث الأول", en: "First trimester" },
  2: { ar: "الثلث الثاني", en: "Second trimester" },
  3: { ar: "الثلث الثالث", en: "Third trimester" },
};

export type WeekStage = {
  from: number;
  size: Bilingual;
  baby: Bilingual;
  you: Bilingual;
  todo: Bilingual;
};

export const weekStages: WeekStage[] = [
  {
    from: 4,
    size: { ar: "حبة خشخاش", en: "a poppy seed" },
    baby: {
      ar: "الجنين بيبدأ ينغرس ويتكوّن.",
      en: "The embryo is implanting and beginning to form.",
    },
    you: { ar: "تأخر الدورة وإرهاق خفيف.", en: "A missed period and some tiredness." },
    todo: {
      ar: "ابدئي حمض الفوليك لو لسه، واحجزي أول زيارة.",
      en: "Start folic acid if you haven't, and book a first visit.",
    },
  },
  {
    from: 8,
    size: { ar: "حبة توت", en: "a raspberry" },
    baby: {
      ar: "القلب بينبض، وأطراف صغيرة بتظهر.",
      en: "The heart is beating and tiny limbs are appearing.",
    },
    you: {
      ar: "غثيان الصباح وكثرة التبول شائعين.",
      en: "Morning sickness and frequent urination are common.",
    },
    todo: {
      ar: "تحاليل الدم وفصيلة الدم وسونار تحديد عمر الحمل.",
      en: "Blood tests, blood group and a dating scan.",
    },
  },
  {
    from: 12,
    size: { ar: "ليمونة صغيرة", en: "a lime" },
    baby: {
      ar: "الأعضاء الأساسية اتكوّنت وبتكمل نموها.",
      en: "The main organs have formed and keep maturing.",
    },
    you: { ar: "الغثيان غالباً بيبدأ يقل.", en: "Nausea often starts to ease." },
    todo: {
      ar: "متابعة شهرية وقياس الضغط والوزن.",
      en: "Monthly check-ups with blood pressure and weight.",
    },
  },
  {
    from: 16,
    size: { ar: "ثمرة أفوكادو", en: "an avocado" },
    baby: { ar: "العظام بتقوى والحركة بتزيد.", en: "Bones are hardening and movement increases." },
    you: { ar: "طاقة أحسن وبطن بدأ يظهر.", en: "More energy and a visible bump." },
    todo: { ar: "حددي ميعاد سونار تفاصيل الجنين.", en: "Schedule the detailed anomaly scan." },
  },
  {
    from: 20,
    size: { ar: "ثمرة موز", en: "a banana" },
    baby: {
      ar: "بيسمع الأصوات، وممكن تحسي بحركته.",
      en: "Your baby hears sounds, and you may feel kicks.",
    },
    you: { ar: "ألم خفيف في الظهر وحرقان معدة.", en: "Mild backache and heartburn." },
    todo: { ar: "سونار تشوهات الجنين حوالي الأسبوع 20.", en: "Anomaly scan around week 20." },
  },
  {
    from: 24,
    size: { ar: "كوز ذرة", en: "an ear of corn" },
    baby: {
      ar: "الرئة بتتطور وليه مواعيد نوم وصحيان.",
      en: "Lungs are developing, with sleep and wake periods.",
    },
    you: { ar: "ممكن تورم بسيط في القدمين.", en: "Slight swelling in the feet can happen." },
    todo: {
      ar: "فحص سكر الحمل بين الأسبوعين 24 و28.",
      en: "Gestational diabetes screening at weeks 24-28.",
    },
  },
  {
    from: 28,
    size: { ar: "باذنجانة", en: "an aubergine" },
    baby: { ar: "بيفتح عينيه وبيزيد وزنه بسرعة.", en: "Eyes open and weight gain speeds up." },
    you: { ar: "النوم أصعب وضيق نفس خفيف.", en: "Harder sleep and mild breathlessness." },
    todo: {
      ar: "الزيارات كل أسبوعين، وتابعي حركة الجنين يومياً.",
      en: "Visits every 2 weeks; notice movements every day.",
    },
  },
  {
    from: 32,
    size: { ar: "ثمرة جوز هند", en: "a coconut" },
    baby: { ar: "غالباً بيبدأ ياخد وضع الرأس لتحت.", en: "Many babies start turning head down." },
    you: { ar: "انقباضات تدريبية غير منتظمة.", en: "Irregular practice contractions." },
    todo: { ar: "ناقشي خطة الولادة مع دكتورك.", en: "Discuss your birth plan with your doctor." },
  },
  {
    from: 36,
    size: { ar: "ثمرة شمام", en: "a cantaloupe" },
    baby: { ar: "الرئتين قربوا يكتملوا.", en: "The lungs are nearly ready." },
    you: {
      ar: "ضغط في الحوض والنفس أسهل شوية.",
      en: "Pelvic pressure; breathing gets a bit easier.",
    },
    todo: {
      ar: "زيارة أسبوعية، وجهزي شنطة المستشفى.",
      en: "Weekly visits; pack your hospital bag.",
    },
  },
  {
    from: 40,
    size: { ar: "بطيخة صغيرة", en: "a small watermelon" },
    baby: { ar: "مكتمل النمو ومستعد للقاكي.", en: "Full term and ready to meet you." },
    you: { ar: "ترقّب علامات الولادة.", en: "Watching for signs of labour." },
    todo: {
      ar: "تابعي مع القسم لو عدّى ميعادك.",
      en: "Stay in touch with the department if you pass your date.",
    },
  },
];

export function stageForWeek(week: number): WeekStage {
  const clamped = Math.min(Math.max(week, MIN_WEEK), MAX_WEEK);
  return [...weekStages].reverse().find((s) => s.from <= clamped) ?? weekStages[0]!;
}

export type Contraction = { start: number; end: number };

/** Average duration and start-to-start interval (seconds) of the last few. */
export function contractionStats(list: Contraction[], last = 6) {
  const recent = list.slice(-last);
  if (recent.length === 0) return null;
  const avg = (values: number[]) =>
    values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length / 1000) : 0;
  const duration = avg(recent.map((c) => c.end - c.start));
  const interval = avg(recent.slice(1).map((c, i) => c.start - recent[i]!.start));
  // "5-1-1": about 5 minutes apart, 1 minute long, for an hour.
  const span = recent[recent.length - 1]!.start - recent[0]!.start;
  const active =
    recent.length >= 6 && interval > 0 && interval <= 330 && duration >= 45 && span >= 25 * 60_000;
  return { duration, interval, active };
}
