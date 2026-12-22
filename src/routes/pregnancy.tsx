import { createFileRoute } from "@tanstack/react-router";
import { CalendarPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { PublicShell } from "@/components/PublicShell";
import { usePreferences } from "@/components/Preferences";
import { ContractionTimer, KickCounter } from "@/components/site/Trackers";
import { WeekDial, WeekNotes } from "@/components/site/WeekDial";
import { cairoDateString } from "@/lib/booking";
import { downloadIcs } from "@/lib/ics";
import { estimatePregnancy, MAX_WEEK, MIN_WEEK } from "@/lib/pregnancy";

export const Route = createFileRoute("/pregnancy")({
  head: () => ({
    meta: [
      { title: "رحلة الحمل — حياة" },
      {
        name: "description",
        content: "حاسبة ميعاد الولادة، دليل الحمل أسبوع بأسبوع، عداد الركلات وتوقيت الانقباضات.",
      },
    ],
  }),
  component: PregnancyPage,
});

const STORAGE_KEY = "hayah-lmp";
const field = "w-full rounded-xl border bg-background px-4 py-3";

function PregnancyPage() {
  const { language, t } = usePreferences();
  const [lmp, setLmp] = useState("");
  const [cycle, setCycle] = useState(28);
  const [week, setWeek] = useState(20);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(cairoDateString(new Date()));
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setLmp(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const estimate = lmp && today ? estimatePregnancy(lmp, today, cycle) : null;

  useEffect(() => {
    if (estimate) setWeek(Math.min(Math.max(estimate.week, MIN_WEEK), MAX_WEEK));
  }, [estimate?.week]);

  const dueText = estimate
    ? new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-GB", {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(new Date(`${estimate.dueDate}T00:00:00Z`))
    : "";

  return (
    <PublicShell title="رحلة الحمل" subtitle="احسبي ميعاد ولادتك المتوقع وتابعي كل أسبوع بأسبوعه">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <section className="rounded-3xl border bg-card p-6 shadow-soft">
          <h2 className="font-display text-xl font-semibold">{t("حاسبة الحمل")}</h2>
          <div className="mt-5 grid gap-4">
            <label className="grid gap-1.5 text-sm font-medium">
              {t("أول يوم في آخر دورة")}
              <input
                type="date"
                value={lmp}
                max={today}
                onChange={(e) => {
                  setLmp(e.target.value);
                  try {
                    localStorage.setItem(STORAGE_KEY, e.target.value);
                  } catch {
                    /* storage unavailable */
                  }
                }}
                className={field}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              {t("طول الدورة بالأيام")}
              <select
                value={cycle}
                onChange={(e) => setCycle(Number(e.target.value))}
                className={field}
              >
                {Array.from({ length: 25 }, (_, i) => i + 21).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {estimate ? (
            <div
              key={estimate.dueDate}
              className="animate-in fade-in slide-in-from-bottom-2 mt-6 rounded-2xl bg-secondary p-5"
              aria-live="polite"
            >
              <p className="text-sm text-muted-foreground">{t("ميعاد الولادة المتوقع")}</p>
              <p className="font-display text-2xl font-bold text-primary">{dueText}</p>
              <p className="mt-2 text-sm">
                {t("أنتِ في الأسبوع")} <b>{estimate.week}</b> {t("و")} <b>{estimate.dayOfWeek}</b>{" "}
                {t("يوم")}.{" "}
                {estimate.daysLeft > 0 && (
                  <>
                    {t("باقي")} <b>{estimate.daysLeft}</b> {t("يوم")}.
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={() =>
                  downloadIcs("hayah-due-date.ics", {
                    title: t("ميعاد الولادة المتوقع"),
                    start: new Date(`${estimate.dueDate}T09:00:00Z`),
                    minutes: 60,
                  })
                }
                className="mt-4 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium"
              >
                <CalendarPlus className="size-4" /> {t("أضيفيه للتقويم")}
              </button>
            </div>
          ) : (
            <p className="mt-6 text-sm text-muted-foreground">
              {lmp
                ? t("التاريخ ده مش مناسب للحساب. اختاري تاريخ خلال آخر 10 شهور.")
                : t("اختاري التاريخ علشان نحسب لك. البيانات بتتحفظ على جهازك بس.")}
            </p>
          )}
        </section>

        <div className="bg-night rounded-3xl p-6">
          <WeekDial week={week} onWeekChange={setWeek} />
        </div>
      </div>

      <WeekNotes week={week} className="rounded-3xl border bg-card p-6" />

      <div id="trackers" className="grid gap-6 pt-6 lg:grid-cols-2">
        <KickCounter />
        <ContractionTimer />
      </div>
    </PublicShell>
  );
}
