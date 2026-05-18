"use client";

import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable, Column } from "@/components/admin/DataTable";
import { useDataStore } from "@/lib/data-store";
import type { AssignmentLogEntry } from "@/lib/types";

export default function AssignmentLogPage() {
  const { assignmentLog } = useDataStore();

  const columns: Column<AssignmentLogEntry>[] = [
    { key: "lead", header: "Lead ID", render: (r) => r.leadId },
    { key: "artist", header: "Artist", render: (r) => r.artistName },
    { key: "city", header: "City", render: (r) => r.city },
    { key: "by", header: "Assigned By", render: (r) => r.assignedBy },
    { key: "at", header: "Date", render: (r) => r.assignedAt },
    { key: "method", header: "Method", render: (r) => r.method },
  ];

  return (
    <div>
      <PageHeader
        title="Lead Assignment Log"
        subtitle="History of lead-to-artist assignments (includes direct lead assignments)"
      />
      <DataTable data={assignmentLog} columns={columns} />
    </div>
  );
}
