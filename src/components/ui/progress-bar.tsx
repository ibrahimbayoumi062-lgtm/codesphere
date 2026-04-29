import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  color?: "blue" | "green" | "purple" | "orange";
  showLabel?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  className,
  color = "blue",
  showLabel = false,
}: ProgressBarProps) {
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  return (
    <div className={cn("space-y-1", className)}>
      {showLabel && (
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>Progress</span>
          <span>{percentage}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
        <div
          className={cn("h-full rounded-full transition-all duration-500", {
            "bg-blue-600": color === "blue",
            "bg-green-600": color === "green",
            "bg-purple-600": color === "purple",
            "bg-orange-500": color === "orange",
          })}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
