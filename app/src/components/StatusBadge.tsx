import type { ObjectiveStatus } from "@/types";
import { getStatusColors, getStatusLabel } from "@/lib/utils";

interface StatusBadgeProps {
  status: ObjectiveStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { bg, text } = getStatusColors(status);
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${bg} ${text}`}
    >
      {getStatusLabel(status)}
    </span>
  );
}
