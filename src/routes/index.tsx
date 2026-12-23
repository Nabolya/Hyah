import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Baby,
  ScanHeart,
  HeartPulse,
  Search,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";
import { doctors as fallbackDoctors, services, egp } from "@/data/clinic";
import { BuilderHero } from "@/components/site/BuilderHero";
import { fetchPublicDoctors, type PublicDoctor } from "@/lib/clinic-data";
import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { ContactSection } from "@/components/ContactSection";
import { usePreferences } from "@/components/Preferences";
import { CountUp, Reveal } from "@/components/Reveal";
import { BrandFooter } from "@/components/Brand";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CallDepartment, EmergencyButton, WarningList } from "@/components/site/Emergency";
import { Faq } from "@/components/site/Faq";
import { WeekDial, WeekNotes } from "@/components/site/WeekDial";
import { roleHome, useAuth } from "@/lib/auth";

type HomeNotice = "sign-in-required" | "role-pending";

// One article per category, so the home page shows the range of the library.
const featured = articles
  .filter((a, i) => articles.findIndex((b) => b.category === a.category) === i)
  .slice(0, 3);

export const Route = createFileRoute("/")({
  // Set by requireRole/Shell when a logged-out visitor hits a role page,
  // so home can explain why they landed here instead of bouncing silently.
  validateSearch: (search: Record<string, unknown>): { notice?: HomeNotice | undefined } => ({
    notice:
      search["notice"] === "sign-in-required" || search["notice"] === "role-pending"
        ? search["notice"]
        : undefined,
  }),
  head: () => ({
    meta: [
      { title: "حياة — قسم النساء والتوليد" },
      {
        name: "description",
        content:
          "HAYAH Obstetrics & Gynecology — book your appointment, follow your pregnancy, and read trusted awareness articles.",
      },
      { property: "og:title", content: "HAYAH — Obstetrics & Gynecology" },
      {
        property: "og:description",
        content:
          "Book your appointment, follow your pregnancy week by week, and keep your scans and reports in one safe place.",
      },
      { property: "og:image", content: "/icon-512.png" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/icon-512.png" },
      { name: "twitter:title", content: "HAYAH — Obstetrics & Gynecology" },
      {
        name: "twitter:description",
        content:
          "Book your appointment, follow your pregnancy week by week, and keep your scans and reports in one safe place.",
      },
      { property: "og:site_name", content: "HAYAH" },
      { property: "og:locale", content: "en_US" },
    ],
  }),
  component: Index,
});

// Patient-facing services of the Obstetrics & Gynecology department.
const careAreas = [
  {
    icon: Baby,
    title: "متابعة الحمل والولادة",
    desc: "متابعة أسبوع بأسبوع، سونار، وخطة ولادة واضحة من أول زيارة لحد ما تشوفي مولودك.",
  },
  {
    icon: Stethoscope,
    title: "أمراض النساء",
    desc: "كشف وعلاج اضطرابات الدورة، الأورام الليفية، بطانة الرحم المهاجرة، والالتهابات.",
  },
  {
    icon: HeartPulse,
    title: "الحقن المجهري والعقم",
    desc: "تقييم كامل لأسباب تأخر الحمل وخطة علاج مناسبة لحالتك خطوة بخطوة.",
  },
  {
    icon: ScanHeart,
    title: "سونار 3D و4D",
    desc: "سونار تشوهات ومتابعة نمو الجنين، وصور 4D تشوفي بيها ملامح البيبي.",
  },
  {
    icon: Activity,
    title: "الحمل الخطر والعناية بعد الولادة",
    desc: "متابعة خاصة للضغط والسكري والحمل الخطر، ودعم كامل بعد الولادة والرضاعة.",
  },
  {
    icon: ShieldCheck,
    title: "الفحص الدوري والوقاية",
    desc: "مسحة عنق الرحم، فحص الثدي، ومتابعة ما بعد الولادة وانقطاع الطمث.",
  },
] as const;

const steps = [
  { title: "أنشئي حسابك", desc: "حساب مريضة في أقل من دقيقة برقم هاتفك وبريدك الإلكتروني." },
  { title: "احجزي موعدك", desc: "اختاري الطبيب والخدمة والوقت المناسب، والسعر واضح قبل الحجز." },
  { title: "تابعي ملفك", desc: "مواعيدك وأشعتك وتحاليلك وفواتيرك محفوظة في صفحتك الخاصة." },
] as const;

function Index() {
  const { language, t } = usePreferences();
  const { session, role } = useAuth();
  const { notice: searchNotice } = Route.useSearch();
  const [notice, setNotice] = useState<HomeNotice | null>(searchNotice ?? null);
  const [week, setWeek] = useState(24);
  const [priceQuery, setPriceQuery] = useState("");

  // Live list from the database, so new doctor accounts appear by themselves.
  const [liveDoctors, setLiveDoctors] = useState<PublicDoctor[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    void fetchPublicDoctors()
      .then((rows) => {
        if (!cancelled && rows?.length) setLiveDoctors(rows);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  const doctors =
    liveDoctors ??
    fallbackDoctors.map((d) => ({ ...d, specialty: "نساء وتوليد", specialtyEn: null }));

  const q = priceQuery.trim().toLowerCase();
  const shownServices = services.filter((s) => `${s.name} ${t(s.name)}`.toLowerCase().includes(q));
  const bookHref = session && role ? roleHome[role] : "/signup";
  const heading = "font-display text-3xl font-bold leading-tight sm:text-4xl";

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        {notice && (
          <div className="mx-auto max-w-6xl px-4 pt-4">
            <div
              role="alert"
              className="flex items-start justify-between gap-3 rounded-2xl border border-primary/40 bg-primary/5 p-4 text-sm font-medium"
            >
              <p>
                {notice === "sign-in-required" ? (
                  <>
                    {t("يرجى تسجيل الدخول أولاً للوصول إلى هذه الصفحة.")}{" "}
                    <Link to="/login" className="font-semibold text-primary hover:underline">
                      {t("تسجيل الدخول")}
                    </Link>
                  </>
                ) : (
                  t("حسابك لا يملك صلاحية الوصول بعد. تواصل مع الأدمن لتفعيل دورك.")
                )}
              </p>
              <button type="button" aria-label={t("إغلاق")} onClick={() => setNotice(null)}>
                <X className="size-4" />
              </button>
            </div>
          </div>
        )}

        <BuilderHero />

        <div className="mx-auto max-w-6xl space-y-24 px-4 pt-16">
          {/* Department in numbers */}
          <Reveal>
            <dl className="grid grid-cols-2 gap-6 rounded-4xl border bg-card p-6 text-center shadow-soft md:grid-cols-4">
              {[
                { value: careAreas.length, suffix: "", label: "مجالات رعاية" },
                { value: 40, suffix: "", label: "أسبوع متابعة حمل" },
                { value: 24, suffix: "/7", label: "طوارئ ولادة" },
                { value: doctors.length, suffix: "", label: "أطباء القسم" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-muted-foreground">{t(stat.label)}</dt>
                  <dd className="font-display text-4xl font-bold text-primary">
                    <CountUp value={stat.value} />
                    {stat.suffix}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Week-by-week dial */}
          <Reveal>
            <section className="bg-night rounded-4xl px-5 py-10 sm:px-10">
              <h2 className={`${heading} text-center`}>{t("رحلة الحمل أسبوعاً بأسبوع")}</h2>
              <div className="mt-8">
                <WeekDial week={week} onWeekChange={setWeek} />
              </div>
              <WeekNotes week={week} className="mt-10" />
            </section>
          </Reveal>

          {/* Care areas */}
          <Reveal>
            <section>
              <h2 className={heading}>{t("رعايتنا لكِ")}</h2>
              <div className="mt-8 grid gap-x-10 md:grid-cols-2">
                {careAreas.map(({ icon: Icon, title, desc }) => (
                  <article key={title} className="group flex gap-5 border-t py-7">
                    <span className="grid size-14 shrink-0 place-items-center rounded-full bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{t(title)}</h3>
                      <p className="mt-1.5 leading-relaxed text-muted-foreground">{t(desc)}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          {/* Journey: a real three-step sequence */}
          <Reveal>
            <section>
              <h2 className={heading}>{t("إزاي تبدئي؟")}</h2>
              <ol className="relative mt-10 grid gap-8 md:grid-cols-3">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-6 hidden h-px bg-gradient-to-r from-primary/10 via-primary/50 to-primary/10 md:block"
                />
                {steps.map((step, i) => (
                  <li key={step.title} className="relative">
                    <span className="grid size-12 place-items-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground ring-8 ring-background">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold">{t(step.title)}</h3>
                    <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-muted-foreground">
                      {t(step.desc)}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          {/* Prices */}
          <Reveal>
            <section id="prices" className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h2 className={heading}>{t("خدماتنا وأسعارها")}</h2>
                <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
                  {t("أسعار واضحة من البداية. السعر النهائي يتأكد معكِ قبل أي إجراء.")}
                </p>
                <label className="relative mt-6 block max-w-sm">
                  <span className="sr-only">{t("ابحثي عن خدمة")}</span>
                  <Search className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="search"
                    value={priceQuery}
                    onChange={(e) => setPriceQuery(e.target.value)}
                    placeholder={t("ابحثي عن خدمة")}
                    className="w-full rounded-full border bg-card py-3 pe-4 ps-11 text-sm"
                  />
                </label>
                <Link
                  to={bookHref}
                  className="btn-grow mt-4 inline-block rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground"
                >
                  {t("احجزي موعدك")}
                </Link>
              </div>
              <ul className="self-start rounded-3xl border bg-card px-6 py-2 shadow-soft">
                {shownServices.map((s) => (
                  <li key={s.name} className="flex items-baseline gap-3 py-3 text-sm">
                    <span className="font-medium">{t(s.name)}</span>
                    <span aria-hidden className="flex-1 border-b border-dotted border-input" />
                    <b className="text-primary">{egp(s.price, language)}</b>
                  </li>
                ))}
                {shownServices.length === 0 && (
                  <li className="py-4 text-sm text-muted-foreground">
                    {t("لا توجد نتائج مطابقة.")}
                  </li>
                )}
              </ul>
            </section>
          </Reveal>

          {/* Warning signs */}
          <Reveal>
            <section className="rounded-4xl border border-destructive/25 bg-destructive/5 p-6 sm:p-10">
              <h2 className={heading}>{t("متى تتصلي فوراً؟")}</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                {t("لو عندك أي علامة من دي أثناء الحمل، ما تستنيش موعدك. اتصلي أو توجهي للمستشفى.")}
              </p>
              <div className="mt-6">
                <WarningList />
              </div>
              <CallDepartment className="mt-7" />
            </section>
          </Reveal>

          {/* Doctors: live from the database when available */}
          <Reveal>
            <section>
              <h2 className={heading}>{t("أطباء القسم")}</h2>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {doctors.map((d) => {
                  const name = language === "ar" ? d.name : (d.nameEn ?? d.name);
                  return (
                    <li
                      key={d.id}
                      className="rounded-3xl border bg-card p-6 text-center shadow-soft"
                    >
                      <span
                        aria-hidden
                        className="mx-auto grid size-16 place-items-center rounded-full bg-secondary font-display text-2xl font-bold text-primary"
                      >
                        {name.replace(/^د\.\s*|^Dr\.\s*/, "").charAt(0)}
                      </span>
                      <h3 className="mt-4 font-display text-lg font-semibold">{name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {language === "ar" ? d.specialty : (d.specialtyEn ?? t(d.specialty))}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          </Reveal>

          {/* Library */}
          <Reveal>
            <section>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 className={heading}>{t("المكتبة التوعوية")}</h2>
                <Link
                  to="/library"
                  className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                >
                  {t("كل المقالات")}
                  <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                </Link>
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {featured.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <h2 className={heading}>{t("أسئلة متكررة")}</h2>
              <Faq />
            </section>
          </Reveal>

          <ContactSection />
        </div>
      </main>
      <BrandFooter />
      <EmergencyButton />
    </div>
  );
}
