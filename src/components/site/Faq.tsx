import { Plus } from "lucide-react";
import { usePreferences } from "@/components/Preferences";
import { faq } from "@/data/faq";

export function Faq() {
  const { language } = usePreferences();
  return (
    <div className="divide-y border-y">
      {faq.map((item) => (
        <details key={item.q.en} className="group">
          <summary className="flex list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
            {item.q[language]}
            <Plus className="size-4 shrink-0 text-primary transition-transform group-open:rotate-45" />
          </summary>
          <p className="animate-in fade-in slide-in-from-top-1 pb-4 text-sm leading-relaxed text-muted-foreground">
            {item.a[language]}
          </p>
        </details>
      ))}
    </div>
  );
}
