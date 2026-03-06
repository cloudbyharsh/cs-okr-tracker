import { OKRCard } from "@/components/OKRCard";
import { getMockTeamData } from "@/lib/mockData";
import type { ObjectiveStatus } from "@/types";

const CURRENT_QUARTER = "Q1 2026";

function getTeamSummary(teamData: ReturnType<typeof getMockTeamData>) {
  const counts: Record<ObjectiveStatus, number> = {
    on_track: 0,
    at_risk: 0,
    off_track: 0,
    not_started: 0,
    complete: 0,
  };

  for (const member of teamData) {
    for (const obj of member.objectives) {
      counts[obj.status]++;
    }
  }

  return counts;
}

export default function ManagerPage() {
  const teamData = getMockTeamData();
  const summary = getTeamSummary(teamData);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Team Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">{CURRENT_QUARTER}</p>
      </div>

      {/* Summary row */}
      <div className="mb-8 grid grid-cols-3 gap-4">
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-center">
          <p className="text-2xl font-bold text-green-700">{summary.on_track}</p>
          <p className="text-sm text-green-600">On Track</p>
        </div>
        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-center">
          <p className="text-2xl font-bold text-yellow-700">{summary.at_risk}</p>
          <p className="text-sm text-yellow-600">At Risk</p>
        </div>
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-center">
          <p className="text-2xl font-bold text-red-700">{summary.off_track}</p>
          <p className="text-sm text-red-600">Off Track</p>
        </div>
      </div>

      {/* Team members */}
      {teamData.map((member) => (
        <div key={member.user.id} className="mb-8">
          <h2 className="mb-3 border-b border-gray-200 pb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
            {member.user.full_name}
          </h2>
          {member.objectives.length === 0 ? (
            <p className="text-sm text-gray-400 italic">No objectives for this quarter.</p>
          ) : (
            <div className="flex flex-col gap-4">
              {member.objectives.map((obj) => (
                <OKRCard key={obj.id} objective={obj} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
