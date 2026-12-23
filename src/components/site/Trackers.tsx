import { RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { usePreferences } from "@/components/Preferences";
import { CallDepartment } from "@/components/site/Emergency";
import { assessContractions } from "@/lib/contraction-alert";
import { contractionStats, type Contraction } from "@/lib/pregnancy";

/** Saved per browser only; nothing leaves the device. */
function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      /* storage unavailable */
    }
    setLoaded(true);
  }, [key]);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable */
    }
  }, [key, value, loaded]);
  return [value, setValue] as const;
}

const mmss = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

const card = "rounded-3xl border bg-card p-6 shadow-soft";
const reset =
  "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium hover:bg-secondary";

export function KickCounter() {
  const { t } = usePreferences();
  const [state, setState] = useStored<{ count: number; started: number | null }>("hayah-kicks", {
    count: 0,
    started: null,
  });
  const clock = (ms: number) =>
    new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

  return (
    <section className={card}>
      <h3 className="font-display text-xl font-semibold">{t("عداد ركلات الجنين")}</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {t("اضغطي مع كل حركة. لو الحركة أقل من المعتاد اتصلي فوراً، ما تستنيش العدد يكمل.")}
      </p>
      <div className="mt-6 grid min-h-56 place-items-center">
        <button
          type="button"
          onClick={() =>
            setState((s) => ({ count: s.count + 1, started: s.started ?? Date.now() }))
          }
          className="relative grid place-items-center rounded-full bg-primary text-primary-foreground shadow-lift transition-all duration-500 ease-out active:scale-95"
          style={{
            width: 144 + Math.min(state.count, 10) * 7,
            height: 144 + Math.min(state.count, 10) * 7,
          }}
        >
          <span key={state.count} className="animate-in zoom-in-50">
            <span className="block font-display text-5xl font-bold">{state.count}</span>
            <span className="block text-sm opacity-80">{t("ركلة")}</span>
            <span className="block text-xs opacity-70" dir="ltr">
              {Math.min(state.count, 10)} / 10
            </span>
          </span>
        </button>
      </div>
      <div className="mt-5 flex min-h-9 flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>{state.started && `${t("بدأتِ الساعة")} ${clock(state.started)}`}</span>
        <button
          type="button"
          className={reset}
          onClick={() => setState({ count: 0, started: null })}
        >
          <RotateCcw className="size-3.5" /> {t("من جديد")}
        </button>
      </div>
    </section>
  );
}

export function ContractionTimer() {
  const { t } = usePreferences();
  const [list, setList] = useStored<Contraction[]>("hayah-contractions", []);
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (start == null) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [start]);

  const stats = contractionStats(list);
  const { level, count } = assessContractions(list);
  const elapsed = start == null ? 0 : Math.max(0, Math.floor((now - start) / 1000));

  function toggle() {
    const time = Date.now();
    if (start == null) {
      setStart(time);
      setNow(time);
    } else {
      setList((l) => [...l, { start, end: time }].slice(-30));
      setStart(null);
    }
  }

  return (
    <section className={card}>
      <h3 className="font-display text-xl font-semibold">{t("توقيت الانقباضات")}</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {t("ابدئي مع أول الانقباض ووقفي لما يخلص. لو عندك نزيف أو نزل ماء، اتصلي من غير ما تستني.")}
      </p>
      <button
        type="button"
        onClick={toggle}
        className={`mt-6 w-full rounded-2xl py-6 text-lg font-semibold ${
          start == null
            ? "bg-secondary text-secondary-foreground"
            : "bg-primary text-primary-foreground"
        }`}
      >
        {start == null ? (
          t("بدأ الانقباض")
        ) : (
          <>
            {t("انتهى الانقباض")} <span dir="ltr">{mmss(elapsed)}</span>
          </>
        )}
      </button>
      {stats && (
        <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
          {[
            ["العدد", String(list.length)],
            ["متوسط المدة", mmss(stats.duration)],
            ["المسافة بينهم", stats.interval ? mmss(stats.interval) : "—"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-muted p-3">
              <dt className="text-xs text-muted-foreground">{t(k!)}</dt>
              <dd className="font-display text-xl font-bold" dir="ltr">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {level === "watch" && (
        <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">
          {t("بعد 3 انقباضات اتصلي بالقسم، وبعد 5 تعالي فوراً.")}
        </p>
      )}
      {(level === "call" || level === "urgent") && (
        <div
          role="alert"
          className="mt-4 rounded-2xl border border-destructive/40 bg-destructive/5 p-4"
        >
          <p className="font-semibold">
            {t(
              level === "urgent"
                ? "اتصلي بالإسعاف أو تعالي المستشفى فوراً."
                : "اتصلي بالقسم أو تعالي للكشف.",
            )}{" "}
            <span className="font-normal text-muted-foreground">
              ({count} {t("انقباضات في آخر ساعتين")})
            </span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {level === "urgent" && (
              <a
                href="tel:123"
                className="rounded-full bg-destructive px-5 py-2.5 text-sm font-bold text-white"
              >
                {t("الإسعاف 123")}
              </a>
            )}
            <CallDepartment />
          </div>
        </div>
      )}
      {list.length > 0 && (
        <button type="button" className={`${reset} mt-4`} onClick={() => setList([])}>
          <RotateCcw className="size-3.5" /> {t("مسح السجل")}
        </button>
      )}
    </section>
  );
}
