import type { ReactNode } from "react";
import { usePreferences } from "@/components/Preferences";
import { BrandFooter } from "@/components/Brand";
import { SiteHeader } from "@/components/site/SiteHeader";
import { EmergencyButton } from "@/components/site/Emergency";

/** Header/layout for public pages — no auth gate. */
export function PublicShell({
  title,
  subtitle,
  translate = true,
  children,
}: {
  title: string;
  subtitle: string;
  /** Set false when title/subtitle are already localized (article content). */
  translate?: boolean;
  children: ReactNode;
}) {
  const { t } = usePreferences();
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <h1 className="hero-rise font-display text-3xl font-bold leading-tight sm:text-4xl">
          {translate ? t(title) : title}
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{translate ? t(subtitle) : subtitle}</p>
        <div className="mt-8 space-y-6">{children}</div>
      </main>
      <BrandFooter />
      <EmergencyButton />
    </div>
  );
}
