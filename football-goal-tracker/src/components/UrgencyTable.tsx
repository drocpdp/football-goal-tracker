"use client";

import { rankTraits } from "@/lib/urgency";
import { sampleTraits } from "@/data/traits.sample";
import { useMemo, useState } from "react";

export default function UrgencyTable() {
  const [age, setAge] = useState(13);
  const [deadline, setDeadline] = useState("2026-02-01");
  const [sessions, setSessions] = useState(5);
  const [repsPer, setRepsPer] = useState(150);

  const ranked = useMemo(
    () =>
      rankTraits({
        traits: sampleTraits,
        age,
        deadlineISO: deadline,
        sessionsPerWeek: sessions,
        plannedRepsPerSession: repsPer,
      }),
    [age, deadline, sessions, repsPer]
  );

  const badge = (status: "GREEN" | "YELLOW" | "RED") =>
    ({
      GREEN:
        "px-2 py-1 rounded text-xs bg-emerald-600/20 text-emerald-300 border border-emerald-700/40",
      YELLOW:
        "px-2 py-1 rounded text-xs bg-amber-600/20 text-amber-300 border border-amber-700/40",
      RED:
        "px-2 py-1 rounded text-xs bg-rose-600/20 text-rose-300 border border-rose-700/40",
    }[status]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <label className="text-sm flex flex-col gap-1">
          <span>Age</span>
          <input
            className="w-full px-3 py-2 rounded border bg-black/10"
            type="number"
            min={8}
            max={18}
            value={age}
            onChange={(e) => setAge(+e.target.value)}
          />
        </label>
        <label className="text-sm flex flex-col gap-1">
          <span>Deadline</span>
          <input
            className="w-full px-3 py-2 rounded border bg-black/10"
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </label>
        <label className="text-sm flex flex-col gap-1">
          <span>Sessions / week</span>
          <input
            className="w-full px-3 py-2 rounded border bg-black/10"
            type="number"
            min={1}
            max={14}
            value={sessions}
            onChange={(e) => setSessions(+e.target.value)}
          />
        </label>
        <label className="text-sm flex flex-col gap-1">
          <span>Planned reps / session</span>
          <input
            className="w-full px-3 py-2 rounded border bg-black/10"
            type="number"
            min={10}
            max={1000}
            value={repsPer}
            onChange={(e) => setRepsPer(+e.target.value)}
          />
        </label>
      </div>

      <div className="overflow-x-auto rounded border border-white/10">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 bg-white/5">
              <th className="py-2 px-4">Trait</th>
              <th className="py-2 px-4">Current</th>
              <th className="py-2 px-4">Target</th>
              <th className="py-2 px-4">Gap</th>
              <th className="py-2 px-4">Req reps/day</th>
              <th className="py-2 px-4">Avail reps/day</th>
              <th className="py-2 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((r) => (
              <tr key={r.id} className="border-t border-white/10">
                <td className="py-2 px-4">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-xs text-gray-400">{r.category}</div>
                </td>
                <td className="py-2 px-4">{r.current ?? "—"}</td>
                <td className="py-2 px-4">{r.target}</td>
                <td className="py-2 px-4">
                  {Number.isFinite(r.gap) ? r.gap.toFixed(2) : "measure"}
                </td>
                <td className="py-2 px-4">{r.requiredDailyReps.toFixed(1)}</td>
                <td className="py-2 px-4">{r.availableDailyReps.toFixed(1)}</td>
                <td className="py-2 px-4">
                  <span className={badge(r.status)}>{r.status}</span>
                </td>
              </tr>
            ))}
            {ranked.length === 0 && (
              <tr>
                <td colSpan={7} className="py-6 text-center text-gray-400">
                  No traits loaded.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
