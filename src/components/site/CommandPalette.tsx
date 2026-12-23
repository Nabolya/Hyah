import { useNavigate } from "@tanstack/react-router";
import { Baby, BookOpen, Home, Mail, Moon, Phone, Timer, UserRound } from "lucide-react";
import { useEffect } from "react";
import { usePreferences } from "@/components/Preferences";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { articles } from "@/data/articles";
import { clinicContact, egp, services } from "@/data/clinic";
import { roleHome, useAuth } from "@/lib/auth";

/** Ctrl/Cmd+K: jump to any page or article. */
export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { language, theme, setTheme, t } = usePreferences();
  const { role } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpenChange]);

  const run = (action: () => void) => () => {
    onOpenChange(false);
    action();
  };

  if (!open) return null;

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder={t("ابحثي عن صفحة أو مقال...")} />
      <CommandList>
        <CommandEmpty>{t("لا توجد نتائج مطابقة.")}</CommandEmpty>
        <CommandGroup heading={t("الصفحات")}>
          <CommandItem onSelect={run(() => void navigate({ to: "/" }))}>
            <Home /> {t("الرئيسية")}
          </CommandItem>
          <CommandItem onSelect={run(() => void navigate({ to: "/pregnancy" }))}>
            <Baby /> {t("حاسبة الحمل")}
          </CommandItem>
          <CommandItem onSelect={run(() => void navigate({ to: "/pregnancy", hash: "trackers" }))}>
            <Timer /> {t("عداد الركلات والانقباضات")}
          </CommandItem>
          <CommandItem onSelect={run(() => void navigate({ to: "/library" }))}>
            <BookOpen /> {t("المكتبة التوعوية")}
          </CommandItem>
          <CommandItem onSelect={run(() => void navigate({ to: "/contact" }))}>
            <Mail /> {t("تواصل معنا")}
          </CommandItem>
          <CommandItem
            onSelect={run(() => void navigate({ to: role ? roleHome[role] : "/login" }))}
          >
            <UserRound /> {t(role ? "صفحتي" : "تسجيل الدخول")}
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading={t("خدماتنا وأسعارها")}>
          {services.map((s) => (
            <CommandItem
              key={s.name}
              value={`${s.name} ${t(s.name)}`}
              onSelect={run(() => void navigate({ to: "/", hash: "prices" }))}
            >
              <span className="flex-1">{t(s.name)}</span>
              <span className="text-muted-foreground">{egp(s.price, language)}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={t("المقالات")}>
          {articles.map((a) => (
            <CommandItem
              key={a.slug}
              value={`${a.title.ar} ${a.title.en}`}
              onSelect={run(
                () => void navigate({ to: "/library/$slug", params: { slug: a.slug } }),
              )}
            >
              <BookOpen /> {a.title[language]}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={t("إجراءات")}>
          <CommandItem onSelect={run(() => setTheme(theme === "dark" ? "light" : "dark"))}>
            <Moon /> {t(theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن")}
          </CommandItem>
          <CommandItem
            onSelect={run(() => {
              window.location.href = `tel:${clinicContact.phones[0]!.replaceAll(" ", "")}`;
            })}
          >
            <Phone /> {t("اتصال بالقسم")}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
