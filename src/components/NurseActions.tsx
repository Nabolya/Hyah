import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { usePreferences } from "@/components/Preferences";
import type { PatientView } from "@/lib/clinic-data";
import { cairoDateString, cairoWallTimeToUtcIso } from "@/lib/booking";
import { displayName } from "@/lib/display-name";
import {
  addNurseTask,
  parseVitals,
  saveVitals,
  type Vitals,
  type VitalsInput,
} from "@/lib/staff-actions";

const field = "w-full rounded-xl border bg-background px-3 py-2 text-sm";
const button =
  "rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60";
const empty: VitalsInput = { bp: "", pulse: "", temp: "", weight: "" };

export function VitalsForm({ patientId }: { patientId: string }) {
  const { t } = usePreferences();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const save = useMutation({
    mutationFn: (values: Vitals) => saveVitals(patientId, values),
    onSuccess: () => {
      toast.success(t("تم حفظ القياسات."));
      setForm(empty);
      setOpen(false);
      void qc.invalidateQueries({ queryKey: ["clinic"] });
    },
    onError: () => toast.error(t("تعذر الحفظ.")),
  });

  if (!open)
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 rounded-full border px-4 py-1.5 text-sm font-medium hover:bg-secondary"
      >
        {t("تسجيل قياسات")}
      </button>
    );

  const inputs = [
    ["bp", "الضغط", "120/80"],
    ["pulse", "النبض", "80"],
    ["temp", "الحرارة", "36.8"],
    ["weight", "الوزن", "70"],
  ] as const;

  return (
    <form
      className="animate-in fade-in slide-in-from-top-1 mt-3 grid grid-cols-2 gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const result = parseVitals(form);
        if ("error" in result) return void toast.error(t(result.error));
        save.mutate(result.values);
      }}
    >
      {inputs.map(([key, label, placeholder]) => (
        <label key={key} className="grid gap-1 text-xs text-muted-foreground">
          {t(label)}
          <input
            dir="ltr"
            inputMode="decimal"
            placeholder={placeholder}
            value={form[key]}
            onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
            className={field}
          />
        </label>
      ))}
      <button type="submit" disabled={save.isPending} className={button}>
        {t("حفظ")}
      </button>
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="rounded-xl border px-4 py-2 text-sm"
      >
        {t("إلغاء")}
      </button>
    </form>
  );
}

export function NewTaskForm({ patients }: { patients: PatientView[] }) {
  const { language, t } = usePreferences();
  const qc = useQueryClient();
  const [patientId, setPatientId] = useState("");
  const [task, setTask] = useState("");
  const [time, setTime] = useState("09:00");
  const add = useMutation({
    mutationFn: () =>
      addNurseTask(patientId, task, cairoWallTimeToUtcIso(cairoDateString(new Date()), time)),
    onSuccess: () => {
      toast.success(t("تمت إضافة المهمة."));
      setTask("");
      void qc.invalidateQueries({ queryKey: ["clinic"] });
    },
    onError: () => toast.error(t("تعذر حفظ المهمة.")),
  });

  return (
    <form
      className="mt-4 grid gap-2 border-t pt-4 sm:grid-cols-[1fr_1.4fr_auto_auto]"
      onSubmit={(e) => {
        e.preventDefault();
        if (patientId && task.trim()) add.mutate();
      }}
    >
      <select
        required
        aria-label={t("المريضة")}
        value={patientId}
        onChange={(e) => setPatientId(e.target.value)}
        className={field}
      >
        <option value="">{t("اختر المريضة")}</option>
        {patients.map((p) => (
          <option key={p.id} value={p.id}>
            {displayName(p.name, p.nameEn, language)}
          </option>
        ))}
      </select>
      <input
        required
        maxLength={200}
        aria-label={t("المهمة")}
        placeholder={t("المهمة")}
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className={field}
      />
      <input
        required
        type="time"
        dir="ltr"
        aria-label={t("الوقت")}
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className={field}
      />
      <button type="submit" disabled={add.isPending} className={button}>
        {t("إضافة مهمة")}
      </button>
    </form>
  );
}
