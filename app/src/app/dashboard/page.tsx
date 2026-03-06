import Link from "next/link";
import { OKRCard } from "@/components/OKRCard";
import { getMockObjectivesForUser } from "@/lib/mockData";

// Using mock data for the MVP scaffold.
// Replace with Supabase data fetching once auth is wired up.
const CURRENT_USER_ID = "user-emp-001";
const CURRENT_QUARTER = "Q1 2026";

export default function DashboardPage() {
  const objectives = getMockObjectivesForUser(CURRENT_USER_ID);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My OKRs</h1>
          <p className="mt-1 text-sm text-gray-500">{CURRENT_QUARTER}</p>
        </div>
        <Link
          href="/objectives/new"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          + New Objective
        </Link>
      </div>

      {objectives.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center">
          <p className="text-sm text-gray-500">
            No objectives yet.{" "}
            <Link href="/objectives/new" className="text-indigo-600 hover:underline">
              Create your first objective.
            </Link>
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {objectives.map((obj) => (
            <OKRCard key={obj.id} objective={obj} />
          ))}
        </div>
      )}
    </div>
  );
}
