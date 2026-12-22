import { Phone, Siren } from "lucide-react";
import { usePreferences } from "@/components/Preferences";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { clinicContact } from "@/data/clinic";

export const warningSigns = [
  "نزيف مهبلي",
  "نزول ماء من الرحم",
  "حركة الجنين قلّت أو اتغيرت",
  "صداع شديد أو زغللة في النظر",
  "ألم شديد ومستمر في البطن",
  "تورم مفاجئ في الوجه أو اليدين",
  "سخونية 38 أو أعلى",
  "انقباضات منتظمة قبل الأسبوع 37",
] as const;

const telHref = `tel:${clinicContact.phones[0]!.replaceAll(" ", "")}`;

export function CallDepartment({ className = "" }: { className?: string }) {
  const { t } = usePreferences();
  return (
    <a
      href={telHref}
      className={`btn-grow inline-flex items-center justify-center gap-2 rounded-full bg-destructive px-6 py-3 font-semibold text-destructive-foreground ${className}`}
    >
      <Phone className="size-4" />
      {t("اتصلي بالقسم")}
      <span dir="ltr">{clinicContact.phones[0]}</span>
    </a>
  );
}

export function WarningList() {
  const { t } = usePreferences();
  return (
    <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
      {warningSigns.map((sign) => (
        <li key={sign} className="flex items-start gap-2.5">
          <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-destructive" />
          {t(sign)}
        </li>
      ))}
    </ul>
  );
}

/** Floating shortcut to the warning signs and the department phone. */
export function EmergencyButton() {
  const { t } = usePreferences();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="fixed bottom-4 end-4 z-30 inline-flex items-center gap-2 rounded-full bg-destructive px-4 py-3 text-sm font-semibold text-destructive-foreground shadow-lift"
        >
          <span aria-hidden className="relative grid place-items-center">
            <span className="animate-ripple absolute size-6 rounded-full border-2 border-current" />
            <Siren className="size-4" />
          </span>
          {t("طوارئ الحمل")}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("متى تتصلي فوراً؟")}</DialogTitle>
          <DialogDescription>
            {t("لو عندك أي علامة من دي أثناء الحمل، ما تستنيش موعدك. اتصلي أو توجهي للمستشفى.")}
          </DialogDescription>
        </DialogHeader>
        <WarningList />
        <CallDepartment />
      </DialogContent>
    </Dialog>
  );
}
