import { createFileRoute, Link } from "@tanstack/react-router";
import { BrandFooter } from "@/components/Brand";
import { usePreferences } from "@/components/Preferences";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SignUpForm } from "@/components/SignUpForm";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "إنشاء حساب مريضة — حياة" },
      {
        name: "description",
        content: "أنشئي حساب مريضة في قسم النساء والتوليد — حياة، لحجز المواعيد ومتابعة ملفك.",
      },
    ],
  }),
  component: SignUpPage,
});

/** Patient self sign-up only, on its own page separate from sign-in. */
function SignUpPage() {
  const { t } = usePreferences();
  return (
    <div className="flex min-h-screen flex-col bg-hero">
      <SiteHeader />
      <div className="hero-rise w-full flex-1 px-4">
        <div className="mx-auto mt-14 max-w-2xl">
          <SignUpForm />
          <p className="mt-5 text-center text-sm text-muted-foreground">
            {t("لديكِ حساب بالفعل؟")}{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">
              {t("تسجيل الدخول")}
            </Link>
          </p>
        </div>
      </div>
      <BrandFooter />
    </div>
  );
}
