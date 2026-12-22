import { useState } from "react";
import { usePreferences } from "@/components/Preferences";
import { MAX_WEEK, MIN_WEEK, stageForWeek, trimesterName, trimesterOf } from "@/lib/pregnancy";

const R = 132;
const C = 2 * Math.PI * R;

/**
 * The 40-week dial: the orb from the Hayah mark grows with the pregnancy.
 * Always rendered on the aubergine stage (bg-night).
 */
export function WeekDial({
  week: controlled,
  onWeekChange,
}: {
  week?: number;
  onWeekChange?: (week: number) => void;
}) {
  const { language, t } = usePreferences();
  const [own, setOwn] = useState(24);
  const week = Math.min(Math.max(controlled ?? own, MIN_WEEK), MAX_WEEK);
  const stage = stageForWeek(week);
  const progress = (week - MIN_WEEK) / (MAX_WEEK - MIN_WEEK);
  const orb = 26 + progress * 74; // percent of the dial

  return (
    <div>
      <div className="relative mx-auto aspect-square w-full max-w-[19rem]">
        <svg viewBox="0 0 300 300" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle
            cx="150"
            cy="150"
            r={R}
            fill="none"
            stroke="rgb(255 255 255 / 0.14)"
            strokeWidth="6"
          />
          <circle
            cx="150"
            cy="150"
            r={R}
            fill="none"
            stroke="var(--glow)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - week / MAX_WEEK)}
            style={{ transition: "stroke-dashoffset 0.5s ease" }}
          />
        </svg>
        <div className="absolute inset-[9%] grid place-items-center">
          <div
            aria-hidden
            className="animate-breathe absolute rounded-full"
            style={{
              width: `${orb}%`,
              height: `${orb}%`,
              background: "radial-gradient(circle at 38% 32%, #fff3ea, #ffb48f 42%, #a63d75 100%)",
              boxShadow: "0 0 60px rgb(255 180 143 / 0.45)",
              transition: "width 0.5s ease, height 0.5s ease",
            }}
          />
          <div className="relative text-center text-[#2a1036]">
            <div className="rounded-3xl bg-white/90 px-4 py-2 shadow-lift">
              <div className="text-xs font-medium">{t("الأسبوع")}</div>
              <div className="font-display text-4xl font-bold leading-none">{week}</div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center">
        <span className="opacity-75">{t("حجم البيبي تقريباً زي")}</span>{" "}
        <strong className="text-glow">{stage.size[language]}</strong>
      </p>
      <p className="text-center text-sm opacity-70">{trimesterName[trimesterOf(week)][language]}</p>

      <label className="mt-4 block">
        <span className="sr-only">{t("اختاري أسبوع الحمل")}</span>
        <input
          type="range"
          min={MIN_WEEK}
          max={MAX_WEEK}
          value={week}
          onChange={(e) => {
            const next = Number(e.target.value);
            setOwn(next);
            onWeekChange?.(next);
          }}
          className="week-range w-full"
          style={{ "--fill": `${progress * 100}%` } as React.CSSProperties}
        />
      </label>
    </div>
  );
}

/** Baby / mother / next step for a week, shown beside or under the dial. */
export function WeekNotes({ week, className = "" }: { week: number; className?: string }) {
  const { language, t } = usePreferences();
  const stage = stageForWeek(week);
  const notes = [
    { title: "البيبي", text: stage.baby[language] },
    { title: "أنتِ", text: stage.you[language] },
    { title: "خطوتك الجاية", text: stage.todo[language] },
  ];
  return (
    <dl className={`grid gap-5 md:grid-cols-3 ${className}`} aria-live="polite">
      {notes.map((n) => (
        <div key={n.title} className="border-s-2 border-glow/60 ps-4">
          <dt className="font-display text-sm font-semibold">{t(n.title)}</dt>
          <dd className="mt-1 text-sm leading-relaxed opacity-80">{n.text}</dd>
        </div>
      ))}
    </dl>
  );
}
