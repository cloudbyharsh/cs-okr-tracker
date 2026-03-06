import type { Objective } from "@/types";
import { formatDate } from "@/lib/utils";
import { ProgressBar } from "./ProgressBar";
import { StatusBadge } from "./StatusBadge";

interface OKRCardProps {
  objective: Objective;
}

export function OKRCard({ objective }: OKRCardProps) {
  const keyResults = objective.key_results ?? [];
  const progress = objective.progress ?? 0;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      {/* Objective header */}
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-base font-semibold text-gray-900">
            {objective.title}
          </h3>
          {objective.description && (
            <p className="mt-1 text-sm text-gray-500">{objective.description}</p>
          )}
        </div>
        <StatusBadge status={objective.status} />
      </div>

      {/* Objective progress */}
      <div className="mb-4">
        <div className="mb-1 flex justify-between text-xs text-gray-500">
          <span>Overall progress</span>
          <span className="font-medium text-gray-700">{progress}%</span>
        </div>
        <ProgressBar progress={progress} />
      </div>

      {/* Key results */}
      {keyResults.length === 0 ? (
        <p className="text-sm text-gray-400 italic">No key results yet.</p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {keyResults.map((kr) => {
            const krProgress = kr.progress ?? 0;
            return (
              <li key={kr.id} className="py-3">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-800">
                    {kr.title}
                  </span>
                  <span className="text-xs text-gray-500">
                    {kr.current_value} / {kr.target_value} {kr.unit}
                  </span>
                </div>
                <div className="mb-1">
                  <ProgressBar progress={krProgress} size="sm" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    Updated {formatDate(kr.updated_at)}
                  </span>
                  <span className="text-xs font-medium text-gray-600">
                    {krProgress}%
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
