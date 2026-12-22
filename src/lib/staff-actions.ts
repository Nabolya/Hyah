import { supabase } from "@/integrations/supabase/client";

/** Day-to-day staff writes. Row Level Security decides who may call them. */

export type VitalsInput = { bp: string; pulse: string; temp: string; weight: string };

/** Returns an Arabic dictionary key, or the row to store (blank = unchanged). */
export function parseVitals(
  input: VitalsInput,
):
  | { error: string }
  | { values: Partial<{ bp: string; pulse: number; temp: number; weight: number }> } {
  const values: Vitals = {};
  const bp = input.bp.trim();
  if (bp) {
    const m = /^(\d{2,3})\/(\d{2,3})$/.exec(bp);
    if (!m || Number(m[1]) <= Number(m[2])) return { error: "اكتبي الضغط بالشكل 120/80." };
    values.bp = bp;
  }
  const numbers = [
    ["pulse", 30, 220, "النبض خارج المدى المعقول."],
    ["temp", 34, 43, "الحرارة خارج المدى المعقول."],
    ["weight", 30, 250, "الوزن خارج المدى المعقول."],
  ] as const;
  for (const [key, min, max, error] of numbers) {
    const raw = input[key].trim();
    if (!raw) continue;
    const n = Number(raw);
    if (!Number.isFinite(n) || n < min || n > max) return { error };
    values[key] = key === "pulse" ? Math.round(n) : n;
  }
  if (Object.keys(values).length === 0) return { error: "أدخلي قياساً واحداً على الأقل." };
  return { values };
}

export type Vitals = Partial<{ bp: string; pulse: number; temp: number; weight: number }>;

export async function saveVitals(patientId: string, values: Vitals) {
  const { data, error } = await supabase
    .from("patients")
    .update(values)
    .eq("id", patientId)
    .select("id");
  if (error) throw error;
  if (!data?.length) throw new Error("no rows updated");
}

export async function addNurseTask(patientId: string, task: string, dueAt: string) {
  const { error } = await supabase
    .from("nurse_tasks")
    .insert({ patient_id: patientId, task: task.trim(), due_at: dueAt });
  if (error) throw error;
}

export async function addBill(patientId: string, service: string, price: number) {
  const { error } = await supabase.from("bills").insert({ patient_id: patientId, service, price });
  if (error) throw error;
}

export async function setBillPaid(billId: string, paid: boolean) {
  const { data, error } = await supabase
    .from("bills")
    .update({ paid })
    .eq("id", billId)
    .select("id");
  if (error) throw error;
  if (!data?.length) throw new Error("no rows updated");
}

export async function completeAppointment(id: string) {
  const { data, error } = await supabase
    .from("appointments")
    .update({ status: "completed" })
    .eq("id", id)
    .eq("status", "scheduled")
    .select("id");
  if (error) throw error;
  if (!data?.length) throw new Error("no rows updated");
}
