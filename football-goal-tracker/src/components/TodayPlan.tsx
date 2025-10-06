"use client";

import { rankTraits } from "@/lib/urgency";
import { sampleTraits } from "@/data/traits.sample";

export default function TodayPlan() {
  const ranked = rankTraits({
    traits: sampleTraits,
    age: 13,
    deadlineISO: "2026-02-01",
    sessionsPerWeek: 5,
    plannedRepsPerSession: 150,
  });

  const reds = ranked.filter(r => r.status === "RED").slice(0, 3);

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Today’s Focus (Top Reds)</h2>
      {reds.length === 0 ? (
        <p className="text-sm text-gray-400">No red traits right now. Nice—maintain yellow ones.</p>
      ) : (
        <ul className="space-y-2">
          {reds.map((r) => (
            <li
              key={r.id}
              className="rounded border border-rose-700/40 bg-rose-900/10 p-3"
            >
              <div className="font-medium">{r.name}</div>
              <div className="text-sm text-gray-300">
                Need ~{Math.max(0, r.requiredDailyReps).toFixed(0)} quality reps today.
              </div>
              <div className="text-xs text-gray-400">
                Avail: {r.availableDailyReps.toFixed(0)} reps/day · Gap:{" "}
                {Number.isFinite(r.gap) ? r.gap.toFixed(2) : "measure"}
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="text-xs text-gray-500">
        Tip: “Skip today” usually adds 1–3 extra days to your ETA. Don’t donate time to your rivals.
      </p>
    </div>
  );
}
