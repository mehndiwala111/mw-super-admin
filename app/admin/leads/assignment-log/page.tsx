"use client";

import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable, Column } from "@/components/admin/DataTable";
import { sampleLeads } from "@/lib/mock-data/leads";

interface AssignmentRow {
  id: string;
  leadId: string;
  artistName: string;
  city: string;
  assignedBy: string;
  assignedAt: string;
  method: string;
}

const rows: AssignmentRow[] = sampleLeads.slice(0, 15).map((l, i) => ({
  id: `assign-${i}`,
  leadId: l.id,
  artistName: ["Ritu Verma", "Meera Singh", "Nisha Kapoor"][i % 3],
  city: l.city,
  assignedBy: i % 2 === 0 ? "System (auto)" : "Rahul Mehta",
  assignedAt: l.date,
  method: i % 2 === 0 ? "Auto-match" : "Manual",
}));

export default function AssignmentLogPage() {
  const columns: Column<AssignmentRow>[] = [
    { key: "lead", header: "Lead ID", render: (r) => r.leadId },
    { key: "artist", header: "Artist", render: (r) => r.artistName },
    { key: "city", header: "City", render: (r) => r.city },
    { key: "by", header: "Assigned By", render: (r) => r.assignedBy },
    { key: "at", header: "Date", render: (r) => r.assignedAt },
    { key: "method", header: "Method", render: (r) => r.method },
  ];

  return (
    <div>
      <PageHeader title="Lead Assignment Log" subtitle="History of lead-to-artist assignments" />
      <DataTable data={rows} columns={columns} />
    </div>
  );
}
