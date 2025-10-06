import { Trait, Rule, UrgencyResult } from "./types";

function signedGap(current: number | null, target: number, rule: Rule) {
  if (current == null || !Number.isFinite(current)) return Number.POSITIVE_INFINITY;
  if (rule === ">=x") return Math.max(0, target - current);
  if (rule === "<=x") return Math.max(0, current - target);
  if (rule === "==x") return current === target ? 0 : 1;
  return Math.max(0, target - current);
}

export function rankTraits(options: {
  traits: Trait[];
  age: number;
  deadlineISO: string;                  // global deadline
  sessionsPerWeek: number;
  plannedRepsPerSession: number;        // default
}): UrgencyResult[] {
  const today = new Date();
  const deadline = new Date(options.deadlineISO);
  const daysLeft = Math.max(1, Math.ceil((+deadline - +today) / 86_400_000));

  const results = options.traits.map((t) => {
    // nearest target for age
    const ages = Object.keys(t.targets).map(Number).sort((a,b)=>a-b);
    const nearest = ages.reduce((p,c)=> Math.abs(c - options.age) < Math.abs(p - options.age) ? c : p, ages[0]);
    const target = t.targets[String(nearest)];
    const gap = signedGap(t.current_score, target, t.target_rule);

    const plannedReps = t.planned_reps_per_session ?? options.plannedRepsPerSession;
    const gainPer100 = t.gain_per_100_reps ?? 0.2; // sensible default for skills
    const repsPerUnit = 100 / Math.abs(gainPer100 || 0.1);

    let requiredDailyReps = 0;
    const availableDailyReps = (options.sessionsPerWeek * plannedReps) / 7;
    let status: "GREEN" | "YELLOW" | "RED" = "GREEN";
    let urgency = 0;

    if (gap > 0) {
      const requiredReps = gap * repsPerUnit;
      requiredDailyReps = requiredReps / daysLeft;
      const paceRatio = requiredDailyReps / Math.max(availableDailyReps, 1);
      status = paceRatio <= 1 ? "YELLOW" : "RED";
      urgency = t.weight * gap * Math.min(3, Math.max(0.5, paceRatio));
    }

    return {
      id: t.id,
      name: t.name,
      category: t.category,
      gap: Number.isFinite(gap) ? gap : target, // if missing, display target as hint to measure
      status,
      urgency,
      requiredDailyReps,
      availableDailyReps,
      target,
      current: t.current_score,
    };
  });

  return results.sort((a, b) => b.urgency - a.urgency);
}
