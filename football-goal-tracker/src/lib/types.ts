export type Rule = ">=x" | "<=x" | "==x";

export type Trait = {
  id: string;
  name: string;
  category: "Survival" | "Impact" | "Specialization" | "Enhancement";
  weight: number; // 3 | 2 | 1.5 | 1
  unit: "seconds" | "percent" | "count" | "score_10";
  target_rule: Rule;
  targets: Record<string, number>; // age -> target value
  current_score: number | null;

  // reps / planning (optional per-trait overrides)
  gain_per_100_reps?: number;       // unit-aware (+/-)
  planned_reps_per_session?: number;
};

export type UrgencyResult = {
  id: string;
  name: string;
  category: Trait["category"];
  gap: number;
  status: "GREEN" | "YELLOW" | "RED";
  urgency: number;
  requiredDailyReps: number;
  availableDailyReps: number;
  target: number;
  current: number | null;
};
