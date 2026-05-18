import { cn } from "@/lib/utils";

type Status =
  | "pending"
  | "approved"
  | "rejected"
  | "active"
  | "suspended"
  | "open"
  | "resolved"
  | "dismissed"
  | "unassigned"
  | "assigned"
  | "closed"
  | "scheduled"
  | "sent"
  | "draft"
  | "completed"
  | "inactive";

const styles: Record<Status, string> = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  active: "bg-emerald-100 text-emerald-800",
  suspended: "bg-red-100 text-red-800",
  open: "bg-amber-100 text-amber-800",
  resolved: "bg-emerald-100 text-emerald-800",
  dismissed: "bg-gray-100 text-gray-700",
  unassigned: "bg-amber-100 text-amber-800",
  assigned: "bg-emerald-100 text-emerald-800",
  closed: "bg-gray-100 text-gray-600",
  scheduled: "bg-violet-100 text-violet-800",
  sent: "bg-blue-100 text-blue-800",
  draft: "bg-gray-100 text-gray-700",
  completed: "bg-emerald-100 text-emerald-800",
  inactive: "bg-gray-100 text-gray-600",
};

export function StatusBadge({
  status,
  className,
}: {
  status: Status;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize",
        styles[status] ?? "bg-gray-100 text-gray-700",
        className
      )}
    >
      {status}
    </span>
  );
}
