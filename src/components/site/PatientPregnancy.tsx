import { useEffect, useState } from "react";
import { DueCalculator } from "@/components/site/DueCalculator";
import { ContractionTimer, KickCounter } from "@/components/site/Trackers";
import { WeekDial, WeekNotes } from "@/components/site/WeekDial";

/** Week view and pregnancy tools on the patient's own page. */
export function PatientPregnancy({ initialWeek }: { initialWeek?: number | null }) {
  const start = initialWeek && initialWeek > 0 ? initialWeek : 20;
  const [week, setWeek] = useState(start);
  useEffect(() => setWeek(start), [start]);
  return (
    <>
      <section className="bg-night rounded-4xl px-5 py-8 sm:px-10">
        <WeekDial week={week} onWeekChange={setWeek} />
        <WeekNotes week={week} className="mt-8" />
      </section>
      <div className="grid gap-6 lg:grid-cols-3">
        <DueCalculator onWeek={setWeek} />
        <KickCounter />
        <ContractionTimer />
      </div>
    </>
  );
}
