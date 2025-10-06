import UrgencyTable from "@/components/UrgencyTable";
import TodayPlan from "@/components/TodayPlan";

export default function DashboardPage() {
  return (
    <main className="max-w-5xl mx-auto p-6 space-y-8">
      <header>
        <h1 className="text-2xl md:text-3xl font-extrabold">Football Goal Tracker</h1>
        <p className="text-sm text-gray-400">
          Urgency-ranked skills with reps-based ETAs to elite benchmarks.
        </p>
      </header>

      <TodayPlan />
      <UrgencyTable />
    </main>
  );
}
