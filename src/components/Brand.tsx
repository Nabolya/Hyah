import { Link } from "@tanstack/react-router";
import { useId } from "react";
import { usePreferences } from "@/components/Preferences";
import { clinicContact } from "@/data/clinic";

/** Hayah brand lockup: icon + wordmark. */
export function Brand({ compact = false }: { compact?: boolean }) {
  const { t } = usePreferences();
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 rounded-xl"
      aria-label={`${t("حياة")} — ${t("الرئيسية")}`}
    >
      <HayahMark className="size-10 shrink-0" />
      <span className="leading-tight">
        <span className="block font-display text-xl font-bold leading-none">{t("حياة")}</span>
        {!compact && (
          <span className="mt-1 hidden text-[11px] font-medium text-muted-foreground sm:block">
            {t("رعاية متكاملة لصحة المرأة")}
          </span>
        )}
      </span>
    </Link>
  );
}

export function BrandFooter() {
  const { t } = usePreferences();
  const columns = [
    {
      title: "للمريضة",
      links: [
        { to: "/signup", label: "إنشاء حساب" },
        { to: "/login", label: "تسجيل الدخول" },
        { to: "/pregnancy", label: "حاسبة الحمل" },
      ],
    },
    {
      title: "القسم",
      links: [
        { to: "/library", label: "المكتبة التوعوية" },
        { to: "/contact", label: "تواصل معنا" },
      ],
    },
  ] as const;

  return (
    <footer className="bg-night mt-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <HayahMark className="size-11" />
            <span className="font-display text-2xl font-bold">{t("حياة")}</span>
          </div>
          <p className="mt-3 max-w-xs text-sm opacity-75">
            {t("قسم النساء والتوليد")}. {t("رعاية متكاملة لصحة المرأة")}.
          </p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={t(c.title)}>
            <h2 className="font-display font-semibold">{t(c.title)}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {c.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="opacity-75 hover:opacity-100 hover:underline">
                    {t(l.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="text-sm">
          <h2 className="font-display text-base font-semibold">{t("مواعيد العمل")}</h2>
          <p className="mt-3 opacity-75">{t(clinicContact.hours)}</p>
          <p className="mt-2 text-glow">{t(clinicContact.emergency)}</p>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-4 pb-20 text-center text-xs opacity-60 sm:pb-4">
        {t("محتوى توعوي فقط، وليس تشخيصاً أو بديلاً عن الكشف الطبي.")}
      </p>
    </footer>
  );
}

/** The Hayah mark: two cupped hands holding a glowing orb. */
export function HayahMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <radialGradient id={id} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#fff3ea" />
          <stop offset="45%" stopColor="#ffb48f" />
          <stop offset="100%" stopColor="#c4527f" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="#2a1036" />
      <circle cx="32" cy="23" r="11" fill={`url(#${id})`} />
      <g
        fill="none"
        stroke="#fbf0f6"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M23 55C22 47 18 41.5 15 36c-2.400-4.500-3.500-9.800-2.800-15.500" />
        <path d="M41 55c1-8 5-13.500 8-19 2.400-4.500 3.500-9.800 2.800-15.500" />
        <path d="M15 36c3-1.600 6.200-.7 8.600 2.200" />
        <path d="M49 36c-3-1.600-6.200-.7-8.6 2.2" />
      </g>
    </svg>
  );
}
