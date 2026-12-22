import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useState } from "react";
import { Brand } from "@/components/Brand";
import { usePreferences } from "@/components/Preferences";
import { CommandPalette } from "@/components/site/CommandPalette";
import { roleHome, useAuth } from "@/lib/auth";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/pregnancy", label: "رحلة الحمل" },
  { to: "/library", label: "المكتبة التوعوية" },
  { to: "/contact", label: "تواصل معنا" },
] as const;

const linkClass =
  "nav-grow whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground";
const iconButton =
  "grid size-10 shrink-0 place-items-center rounded-full border bg-card hover:bg-secondary";

export function SiteHeader() {
  const { language, theme, setLanguage, setTheme, t } = usePreferences();
  const { session, role, signOut } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const nav = (
    <>
      {links.map((l) => (
        <Link
          key={l.to}
          to={l.to}
          className={linkClass}
          activeOptions={{ exact: l.to === "/" }}
          activeProps={{ className: "bg-secondary !text-foreground" }}
          onClick={() => setMenuOpen(false)}
        >
          {t(l.label)}
        </Link>
      ))}
    </>
  );

  const account =
    session && role ? (
      <>
        <Link
          to={roleHome[role]}
          className="btn-grow whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          onClick={() => setMenuOpen(false)}
        >
          {t("صفحتي")}
        </Link>
        <button
          type="button"
          className={iconButton}
          aria-label={t("تسجيل الخروج")}
          title={t("تسجيل الخروج")}
          onClick={() => void signOut().then(() => navigate({ to: "/" }))}
        >
          <LogOut className="size-4 rtl:-scale-x-100" />
        </button>
      </>
    ) : (
      <>
        <Link to="/login" className={linkClass} onClick={() => setMenuOpen(false)}>
          {t("تسجيل الدخول")}
        </Link>
        <Link
          to="/signup"
          className="btn-grow whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          onClick={() => setMenuOpen(false)}
        >
          {t("إنشاء حساب")}
        </Link>
      </>
    );

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-lg">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-4">
        <Brand />
        <nav className="hidden items-center gap-1 lg:flex" aria-label={t("القائمة الرئيسية")}>
          {nav}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={iconButton}
            aria-label={t("بحث سريع")}
            title={`${t("بحث سريع")} (Ctrl+K)`}
            onClick={() => setSearchOpen(true)}
          >
            <Search className="size-4" />
          </button>
          <button
            type="button"
            className={iconButton}
            aria-label={t(theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن")}
            title={t(theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن")}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            type="button"
            className={`${iconButton} text-sm font-semibold`}
            aria-label={language === "ar" ? "Switch to English" : "التبديل إلى العربية"}
            onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
          >
            {language === "ar" ? "EN" : "ع"}
          </button>
          <div className="hidden items-center gap-2 lg:flex">{account}</div>
          <button
            type="button"
            className={`${iconButton} lg:hidden`}
            aria-expanded={menuOpen}
            aria-label={t("القائمة")}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="animate-in fade-in slide-in-from-top-2 border-t px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label={t("القائمة الرئيسية")}>
            {nav}
          </nav>
          <div className="mt-3 flex items-center gap-2 border-t pt-3">{account}</div>
        </div>
      )}
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
