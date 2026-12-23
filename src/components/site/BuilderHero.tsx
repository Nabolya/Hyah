import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Minus, Plus, X } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { usePreferences } from "@/components/Preferences";
import { egp, services } from "@/data/clinic";
import { roleHome, useAuth } from "@/lib/auth";

/** Services a patient can count up, and one-off additions she can switch on. */
const visits = [
  { name: "كشف عادي", dot: "#ffb48f", qty: 1 },
  { name: "كشف استشاري", dot: "#e07aa8", qty: 0 },
  { name: "سونار 2D", dot: "#7fd1c1", qty: 1 },
  { name: "سونار 4D", dot: "#b9a2f2", qty: 0 },
];
const additions = [
  { name: "تحاليل متابعة حمل", dot: "#e07aa8" },
  { name: "إقامة يوم بالقسم", dot: "#7fd1c1" },
  { name: "حضانة يوم", dot: "#ffb48f" },
  { name: "منظار رحمي", dot: "#b9a2f2" },
];

const priceOf = (name: string) => services.find((s) => s.name === name)?.price ?? 0;
const rise = (delay: number): CSSProperties => ({ animationDelay: `${delay}s` });

/**
 * Home hero: the illustration in the middle, additions on one side and a live
 * price estimate on the other. Prices come from src/data/clinic.ts.
 */
export function BuilderHero() {
  const { language, t } = usePreferences();
  const { session, role } = useAuth();
  const [qty, setQty] = useState<Record<string, number>>(() =>
    Object.fromEntries(visits.map((v) => [v.name, v.qty])),
  );
  const [picked, setPicked] = useState<string[]>([]);

  const count = visits.reduce((n, v) => n + qty[v.name]!, 0) + picked.length;
  const total =
    visits.reduce((sum, v) => sum + priceOf(v.name) * qty[v.name]!, 0) +
    picked.reduce((sum, name) => sum + priceOf(name), 0);
  const price = egp(total, language);
  const bookHref = session && role ? roleHome[role] : "/signup";

  const change = (name: string, next: number) =>
    setQty((now) => ({ ...now, [name]: Math.min(9, Math.max(0, next)) }));
  const toggle = (name: string) =>
    setPicked((now) => (now.includes(name) ? now.filter((n) => n !== name) : [...now, name]));

  return (
    <section className="px-2 pt-2">
      <div className="bg-night relative overflow-hidden rounded-[28px]">
        <Petals />
        <div className="relative grid gap-8 px-5 pt-8 sm:px-8 lg:min-h-[max(640px,calc(100svh-90px))] lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)_minmax(0,360px)] lg:gap-6 lg:px-[2.6%] lg:pt-10">
          <div className="contents lg:flex lg:flex-col lg:pb-8">
            <div className="order-1 flex flex-col">
              <h1
                className="hero-rise font-display text-4xl font-extrabold leading-[1.25] sm:text-5xl sm:leading-[1.2]"
                style={rise(0.1)}
              >
                {t("رعاية تبدأ من الحياة")}
              </h1>
              <p className="hero-rise mt-4 leading-relaxed opacity-80" style={rise(0.2)}>
                {t(
                  "احجزي موعدك، تابعي حملك أسبوعاً بأسبوع، واحتفظي بأشعتك وتقاريرك في مكان آمن — بخصوصية كاملة وبدون انتظار.",
                )}
              </p>
              <Link
                to="/pregnancy"
                className="hero-rise mt-4 self-start rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:bg-white/10"
                style={rise(0.3)}
              >
                {t("احسبي ميعاد ولادتك")}
              </Link>
            </div>

            <ul
              aria-label={t("إضافات")}
              className="order-4 flex flex-col gap-2 pb-4 lg:mt-auto lg:pb-0 lg:pt-6"
            >
              {additions.map((item, i) => {
                const on = picked.includes(item.name);
                return (
                  <li key={item.name} className="hero-rise" style={rise(0.4 + i * 0.09)}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(item.name)}
                      className={`flex h-14 w-full items-center gap-3 rounded-full p-1.5 pe-3 text-start font-medium transition-[background-color,color,translate] hover:translate-x-1 rtl:hover:-translate-x-1 ${on ? "bg-white text-[#2a1036]" : "bg-white/12"}`}
                    >
                      <span
                        aria-hidden
                        className="aspect-square h-full rounded-full"
                        style={{ background: item.dot }}
                      />
                      <span className="flex-1 truncate">{t(item.name)}</span>
                      <span
                        aria-hidden
                        className={`grid size-8 shrink-0 place-items-center rounded-full ${on ? "bg-[#2a1036] text-white" : "border border-white/50"}`}
                      >
                        {on ? (
                          <Check className="size-4" strokeWidth={3} />
                        ) : (
                          <Plus className="size-4" />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* the picture: first on phones after the text, centred on wide screens */}
          <div className="order-2 flex items-end justify-center self-end lg:order-none">
            <div className="hero-settle w-full max-w-[min(440px,58svh)] overflow-hidden rounded-t-full">
              <img
                src="/images/hero-mother.svg"
                alt={t("أم حامل تحتضن بطنها — رسم توضيحي")}
                className="block w-full"
              />
            </div>
          </div>

          <div
            className="hero-rise order-3 flex flex-col gap-3 lg:order-none lg:pb-8"
            style={rise(0.3)}
          >
            <p className="self-start rounded-full bg-black/20 px-4 py-1.5 text-sm font-medium">
              {t("تقدير مبدئي")} · {count} {t("خدمة")}
            </p>
            <p
              className="font-display text-5xl font-bold leading-none tabular-nums"
              aria-live="polite"
            >
              <span key={price} className="price-pop inline-block">
                {price}
              </span>
            </p>
            <Link
              to={bookHref}
              className="btn-grow flex h-14 items-center justify-center gap-2.5 rounded-full bg-glow text-lg font-semibold text-[#2a1036]"
            >
              {t(session ? "صفحتي" : "احجزي موعدك")}
              <ArrowRight className="size-5 rtl:-scale-x-100" />
            </Link>

            <h2 className="mt-3 opacity-80">{t("زيارتك")}</h2>
            <ul className="flex flex-col gap-2">
              {visits.map((v) => {
                const n = qty[v.name]!;
                return (
                  <li key={v.name} className="flex items-center gap-1">
                    <span
                      className={`me-auto flex h-10 min-w-0 items-center gap-2 rounded-full bg-black/20 pe-3 ps-2.5 text-[13px] transition-opacity ${n ? "" : "opacity-55"}`}
                    >
                      <span
                        aria-hidden
                        className="size-5 shrink-0 rounded-full"
                        style={{ background: v.dot }}
                      />
                      <span className="truncate">{t(v.name)}</span>
                      <span className="tabular-nums opacity-70" dir="ltr">
                        {n}×
                      </span>
                    </span>
                    <Round
                      label={`${t("قللي")} ${t(v.name)}`}
                      onClick={() => change(v.name, n - 1)}
                    >
                      <Minus className="size-4" />
                    </Round>
                    <Round
                      label={`${t("زودي")} ${t(v.name)}`}
                      onClick={() => change(v.name, n + 1)}
                    >
                      <Plus className="size-4" />
                    </Round>
                    <Round label={`${t("شيلي")} ${t(v.name)}`} onClick={() => change(v.name, 0)}>
                      <X className="size-3.5" />
                    </Round>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs opacity-60">
              {t("أسعار واضحة من البداية. السعر النهائي يتأكد معكِ قبل أي إجراء.")}
            </p>

            <ol aria-label={t("الخطوات")} className="flex flex-wrap justify-center gap-2 pt-2">
              {["الخدمة", "الإضافات", "الحجز"].map((step, i) => (
                <li
                  key={step}
                  className="flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-[#2a1036]"
                >
                  {(i === 0 ? count > picked.length : i === 1 && picked.length > 0) && (
                    <Check className="size-3.5" strokeWidth={3} />
                  )}
                  {t(step)}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p className="relative px-5 py-3 text-center text-sm opacity-60">
          {t("القسم تحت إدارة د. أشرقت · د. محمد حسام · د. يوسف نبيل")}
        </p>
      </div>
    </section>
  );
}

function Petals() {
  const colors = ["#ffb48f", "#fbeee2", "#e07aa8"];
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size] motion-reduce:hidden"
    >
      {[12, 24, 33, 41, 58, 66, 74, 83, 91].map((left, i) => (
        <span
          key={left}
          className="absolute top-0 rounded-[80%_10%_80%_30%] opacity-70"
          style={{
            left: `${left}%`,
            width: 10 + (i % 3) * 4,
            height: 8 + (i % 3) * 3,
            background: colors[i % colors.length],
            animation: `petal-fall ${11 + ((i * 3) % 7)}s linear ${-i * 2.3}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Round({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-8 shrink-0 place-items-center rounded-full bg-black/15 transition-colors hover:bg-white hover:text-[#2a1036]"
    >
      {children}
    </button>
  );
}
