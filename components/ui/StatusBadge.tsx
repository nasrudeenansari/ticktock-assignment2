import { TimesheetStatus } from "@/types";

interface StatusBadgeProps {
  status: TimesheetStatus;
}

const statusConfig: Record<TimesheetStatus, { label: string; className: string }> = {
  COMPLETED: {
    label: "COMPLETED",
    className: "bg-green-100 text-green-700 border border-green-200",
  },
  INCOMPLETE: {
    label: "INCOMPLETE",
    className: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  },
  MISSING: {
    label: "MISSING",
    className: "bg-pink-100 text-pink-600 border border-pink-200",
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold tracking-wide ${config.className}`}
    >
      {config.label}
    </span>
  );
}
