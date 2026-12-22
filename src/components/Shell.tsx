import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { usePreferences } from "@/components/Preferences";
import { BrandFooter } from "@/components/Brand";
import { CountUp } from "@/components/Reveal";
import { SiteHeader } from "@/components/site/SiteHeader";
import { roleHome, useAuth, type AppRole } from "@/lib/auth";

const roles = [
  { to: "/admin", label: "الأدمن", role: "admin" },
  { to: "/doctor", label: "الدكتور", role: "doctor" },
  { to: "/nurse", label: "التمريض", role: "nurse" },
  { to: "/patient", label: "المريضة", role: "patient" },
] as const;

export function Shell({
  title,
  subtitle,
  requiredRole,
  children,
}: {
  title: string;
  subtitle: string;
  requiredRole?: AppRole;
  children: ReactNode;
}) {
  const { t } = usePreferences();
  const { session, role, loading } = useAuth();
  const navigate = useNavigate();
  const pathname = useLocation({ select: (location) => location.pathname });

  // Client-side gate for direct URL entry / refresh: the session lives in
  // browser storage, so beforeLoad cannot check it during SSR. Until the
  // check resolves we render a placeholder instead of page content.
  const required =
    requiredRole ?? (roles.find((r) => r.to === pathname)?.role as AppRole | undefined);
  const allowed =
    !loading && !!session && !!role && (role === "admin" || !required || role === required);

  useEffect(() => {
    if (loading) return;
    if (!session) {
      void navigate({ to: "/", search: { notice: "sign-in-required" } });
    } else if (!role) {
      void navigate({ to: "/", search: { notice: "role-pending" } });
    } else if (required && role !== "admin" && role !== required) {
      void navigate({ to: roleHome[role] });
    }
  }, [loading, session, role, required, navigate]);

  const visibleRoles = role === "admin" ? roles : [];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <div className="bg-night hero-rise rounded-3xl px-6 py-7 sm:px-8">
          <h1 className="font-display text-2xl font-bold leading-snug sm:text-3xl">{t(title)}</h1>
          <p className="mt-1 opacity-75">{t(subtitle)}</p>
          {visibleRoles.length > 0 && (
            <nav className="mt-5 flex flex-wrap gap-2" aria-label={t("لوحات التحكم")}>
              {visibleRoles.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  className="rounded-full border border-white/25 px-4 py-1.5 text-sm hover:bg-white/10"
                  activeProps={{ className: "!border-glow !bg-glow !text-[#2a1036] font-semibold" }}
                >
                  {t(r.label)}
                </Link>
              ))}
            </nav>
          )}
        </div>
        <div className="mt-6 space-y-6">
          {allowed ? (
            children
          ) : (
            <p className="text-muted-foreground">{t("جاري التحقق من الجلسة...")}</p>
          )}
        </div>
      </main>
      <BrandFooter />
    </div>
  );
}

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  const { t } = usePreferences();
  return (
    <section className="rounded-3xl border bg-card p-5 shadow-soft sm:p-6">
      <h2 className="mb-4 font-display text-lg font-semibold">{t(title)}</h2>
      {children}
    </section>
  );
}

export function Stat({ label, value }: { label: string; value: ReactNode }) {
  const { t } = usePreferences();
  return (
    <div className="hero-rise rounded-2xl border bg-card p-4 shadow-soft">
      <div className="text-sm text-muted-foreground">{t(label)}</div>
      <div className="mt-1 font-display text-2xl font-bold text-primary">
        {typeof value === "number" ? <CountUp value={value} /> : value}
      </div>
    </div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  const { t } = usePreferences();
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-muted-foreground">
            {head.map((h) => (
              <th key={h} className="p-2 text-start font-medium">
                {t(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b transition-colors last:border-0 hover:bg-muted/60">
              {r.map((c, j) => (
                <td key={j} className="p-2">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  const { t } = usePreferences();
  return (
    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-secondary-foreground">
      {typeof children === "string" ? t(children) : children}
    </span>
  );
}
