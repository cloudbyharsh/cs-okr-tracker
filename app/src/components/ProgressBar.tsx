interface ProgressBarProps {
  progress: number; // 0–100
  size?: "sm" | "md";
}

export function ProgressBar({ progress, size = "md" }: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  const trackHeight = size === "sm" ? "h-1.5" : "h-2.5";

  const fillColor =
    clampedProgress >= 70
      ? "bg-green-500"
      : clampedProgress >= 40
        ? "bg-yellow-400"
        : "bg-red-500";

  return (
    <div className={`w-full rounded-full bg-gray-200 ${trackHeight}`}>
      <div
        className={`${trackHeight} rounded-full ${fillColor} transition-all duration-300`}
        style={{ width: `${clampedProgress}%` }}
        role="progressbar"
        aria-valuenow={clampedProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
}
