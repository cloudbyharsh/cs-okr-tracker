import type { KeyResult, Objective, ObjectiveStatus } from "@/types";

/**
 * Calculates progress percentage for a key result.
 * Returns a value between 0 and 100.
 */
export function calculateProgress(kr: KeyResult): number {
  const range = kr.target_value - kr.start_value;
  if (range === 0) return 100;
  const progress = ((kr.current_value - kr.start_value) / range) * 100;
  return Math.min(100, Math.max(0, Math.round(progress)));
}

/**
 * Calculates the average progress across all key results for an objective.
 */
export function calculateObjectiveProgress(keyResults: KeyResult[]): number {
  if (keyResults.length === 0) return 0;
  const total = keyResults.reduce((sum, kr) => sum + calculateProgress(kr), 0);
  return Math.round(total / keyResults.length);
}

/**
 * Derives objective status from progress percentage.
 */
export function getStatus(progress: number): ObjectiveStatus {
  if (progress >= 70) return "on_track";
  if (progress >= 40) return "at_risk";
  return "off_track";
}

/**
 * Returns a human-readable label for a status value.
 */
export function getStatusLabel(status: ObjectiveStatus): string {
  const labels: Record<ObjectiveStatus, string> = {
    not_started: "Not Started",
    on_track: "On Track",
    at_risk: "At Risk",
    off_track: "Off Track",
    complete: "Complete",
  };
  return labels[status];
}

/**
 * Returns Tailwind color classes for a given status.
 */
export function getStatusColors(status: ObjectiveStatus): {
  bg: string;
  text: string;
} {
  const colors: Record<ObjectiveStatus, { bg: string; text: string }> = {
    not_started: { bg: "bg-gray-100", text: "text-gray-600" },
    on_track: { bg: "bg-green-100", text: "text-green-700" },
    at_risk: { bg: "bg-yellow-100", text: "text-yellow-700" },
    off_track: { bg: "bg-red-100", text: "text-red-700" },
    complete: { bg: "bg-blue-100", text: "text-blue-700" },
  };
  return colors[status];
}

/**
 * Formats a date string to a readable format (e.g. "Mar 3, 2026").
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Enriches objectives with computed progress and status.
 */
export function enrichObjectives(objectives: Objective[]): Objective[] {
  return objectives.map((obj) => {
    const keyResults = obj.key_results ?? [];
    const progress = calculateObjectiveProgress(keyResults);
    const status =
      obj.status === "complete"
        ? "complete"
        : keyResults.length === 0
          ? "not_started"
          : getStatus(progress);

    return {
      ...obj,
      progress,
      status,
      key_results: keyResults.map((kr) => ({
        ...kr,
        progress: calculateProgress(kr),
      })),
    };
  });
}
