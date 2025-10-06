import type { Trait } from "@/lib/types";

export const sampleTraits: Trait[] = [
  {
    id: "duels_won",
    name: "Aggressiveness / Duels Won %",
    category: "Survival",
    weight: 3,
    unit: "percent",
    target_rule: ">=x",
    targets: { "13": 65, "14": 70, "15": 75 },
    current_score: 22,
    gain_per_100_reps: 1.5,
    planned_reps_per_session: 80
  },
  {
    id: "first_touch_ground",
    name: "First Touch (Ground)",
    category: "Survival",
    weight: 3,
    unit: "score_10",
    target_rule: ">=x",
    targets: { "13": 8, "14": 9, "15": 9 },
    current_score: 5.5,
    gain_per_100_reps: 0.2
  },
  {
    id: "accel_0_5m",
    name: "Acceleration 0–5m",
    category: "Survival",
    weight: 3,
    unit: "seconds",
    target_rule: "<=x",
    targets: { "13": 1.2, "14": 1.15, "15": 1.1 },
    current_score: 1.34,
    gain_per_100_reps: -0.01,
    planned_reps_per_session: 40
  },
  {
    id: "shielding",
    name: "Shielding Strength (sec)",
    category: "Impact",
    weight: 2,
    unit: "seconds",
    target_rule: ">=x",
    targets: { "13": 10, "14": 12, "15": 14 },
    current_score: 4.0,
    gain_per_100_reps: 0.7
  }
];
