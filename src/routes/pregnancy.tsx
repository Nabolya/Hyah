import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PublicShell } from "@/components/PublicShell";
import { usePreferences } from "@/components/Preferences";
import { DueCalculator } from "@/components/site/DueCalculator";
import { ContractionTimer, KickCounter } from "@/components/site/Trackers";
import { WeekDial, WeekNotes } from "@/components/site/WeekDial";

export const Route = createFileRoute("/pregnancy")({
  head: () => ({
    meta: [
      { title: "رحلة الحمل — حياة" },
      {
        name: "description",
        content: "حاسبة ميعاد الولادة، دليل الحمل أسبوع بأسبوع، عداد الركلات وتوقيت الانقباضات.",
      },
    ],
  }),
  component: PregnancyPage,
});

function PregnancyPage() {
  const [week, setWeek] = useState(20);

  return (
    <PublicShell title="رحلة الحمل" subtitle="احسبي ميعاد ولادتك المتوقع وتابعي كل أسبوع بأسبوعه">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <DueCalculator onWeek={setWeek} />

        <div className="bg-night rounded-3xl p-6">
          <WeekDial week={week} onWeekChange={setWeek} />
        </div>
      </div>

      <WeekNotes week={week} className="rounded-3xl border bg-card p-6" />

      <div id="trackers" className="grid gap-6 pt-6 lg:grid-cols-2">
        <KickCounter />
        <ContractionTimer />
      </div>
    </PublicShell>
  );
}
