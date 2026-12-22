import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Baby, HeartPulse, Search, ShieldCheck, Stethoscope, X } from "lucide-react";
import { services, egp } from "@/data/clinic";
import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { ContactSection } from "@/components/ContactSection";
import { usePreferences } from "@/components/Preferences";
import { Reveal } from "@/components/Reveal";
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

        {/* Hero: the 40-week dial */}
        <section className="mx-auto max-w-7xl px-3 pt-3">
          <div className="bg-night overflow-hidden rounded-4xl px-5 py-10 sm:px-12 sm:py-14">
            <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="hero-rise">
                <h1 className="font-display text-4xl font-extrabold leading-[1.25] sm:text-6xl sm:leading-[1.2]">
                  {t("رعاية تبدأ من الحياة")}
                </h1>
                <p className="mt-5 max-w-lg text-lg leading-relaxed opacity-80">
                  {t(
                    "احجزي موعدك، تابعي حملك أسبوعاً بأسبوع، واحتفظي بأشعتك وتقاريرك في مكان آمن — بخصوصية كاملة وبدون انتظار.",
                  )}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    to={bookHref}
                    className="btn-grow rounded-full bg-glow px-7 py-3.5 font-semibold text-[#2a1036]"
                  >
                    {t(session ? "صفحتي" : "احجزي موعدك")}
                  </Link>
                  <Link
                    to="/pregnancy"
                    className="rounded-full border border-white/30 px-7 py-3.5 font-semibold hover:bg-white/10"
                  >
                    {t("احسبي ميعاد ولادتك")}
                  </Link>
                </div>
                <p className="mt-8 text-sm opacity-60">
                  {t("القسم تحت إدارة د. أشرقت · د. محمد حسام · د. يوسف نبيل")}
                </p>
              </div>
              <div className="hero-rise" style={{ animationDelay: "150ms" }}>
                <WeekDial week={week} onWeekChange={setWeek} />
              </div>
            </div>
            <WeekNotes week={week} className="mx-auto mt-10 max-w-6xl" />
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-24 px-4 pt-24">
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
