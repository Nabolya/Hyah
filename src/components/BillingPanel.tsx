import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { usePreferences } from "@/components/Preferences";
import { Panel } from "@/components/Shell";
import { egp } from "@/data/clinic";
import type { PatientView, ServiceView } from "@/lib/clinic-data";
import { displayName } from "@/lib/display-name";
import { addBill, setBillPaid } from "@/lib/staff-actions";

const field = "rounded-xl border bg-background px-4 py-2.5 text-sm";

/** Admin: add a service to a patient's bill and record payment. */
export function BillingPanel({
  patients,
  services,
}: {
  patients: PatientView[];
  services: ServiceView[];
}) {
  const { language, t } = usePreferences();
  const qc = useQueryClient();
  const [patientId, setPatientId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const patient = patients.find((p) => p.id === patientId);
  const service = services.find((s) => s.id === serviceId);

  const done = (message: string) => () => {
    toast.success(t(message));
    void qc.invalidateQueries({ queryKey: ["clinic"] });
  };
  const onError = () => toast.error(t("تعذر الحفظ."));
  const add = useMutation({
    mutationFn: () => addBill(patientId, service!.name, service!.price),
    onSuccess: done("تمت إضافة الخدمة للفاتورة."),
    onError,
  });
  const pay = useMutation({
    mutationFn: (v: { id: string; paid: boolean }) => setBillPaid(v.id, v.paid),
    onSuccess: done("تم تحديث الدفع."),
    onError,
  });

  return (
    <Panel title="الفواتير والمدفوعات">
      <form
        className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]"
        onSubmit={(e) => {
          e.preventDefault();
          if (patient && service) add.mutate();
        }}
      >
        <select
          aria-label={t("المريضة")}
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
          className={field}
          required
        >
          <option value="">{t("اختر المريضة")}</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {displayName(p.name, p.nameEn, language)}
            </option>
          ))}
        </select>
        <select
          aria-label={t("الخدمة")}
          value={serviceId}
          onChange={(e) => setServiceId(e.target.value)}
          className={field}
          required
        >
          <option value="">{t("اختر الخدمة")}</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {t(s.name)} — {egp(s.price, language)}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={add.isPending}
          className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
        >
          {t("إضافة للفاتورة")}
        </button>
      </form>
      {patient && (
        <ul className="mt-4 divide-y">
          {patient.bills.length === 0 && (
            <li className="py-3 text-sm text-muted-foreground">{t("لا توجد فواتير بعد.")}</li>
          )}
          {patient.bills.map((b) => (
            <li
              key={b.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
            >
              <span>
                {t(b.service)} — <b>{egp(b.price, language)}</b>
              </span>
              <button
                type="button"
                disabled={pay.isPending}
                onClick={() => pay.mutate({ id: b.id, paid: !b.paid })}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${b.paid ? "border-jade/40 text-jade" : "hover:bg-secondary"}`}
              >
                {b.paid ? `✓ ${t("مدفوع")}` : t("تسجيل الدفع")}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
