"use client";

import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable, Column } from "@/components/admin/DataTable";
import { Button } from "@/components/ui/button";
import { useDataStore } from "@/lib/data-store";
import type { Artist } from "@/lib/types";

export default function SuspendedArtistsPage() {
  const { artists, updateArtist, setArtists } = useDataStore();
  const suspended = artists.filter((a) => a.status === "suspended");

  const columns: Column<Artist>[] = [
    { key: "name", header: "Name", render: (r) => r.name },
    { key: "city", header: "City", render: (r) => r.city },
    { key: "date", header: "Suspension Date", render: (r) => r.suspendedAt ?? "—" },
    { key: "reason", header: "Reason", render: (r) => r.suspensionReason ?? "—" },
    { key: "by", header: "Suspended By", render: (r) => r.suspendedBy ?? "—" },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">View Details</Button>
          <Button
            size="sm"
            variant="success"
            onClick={() =>
              updateArtist(r.id, {
                status: "active",
                suspensionReason: undefined,
                suspendedAt: undefined,
                suspendedBy: undefined,
              })
            }
          >
            Lift Suspension
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => setArtists((prev) => prev.filter((a) => a.id !== r.id))}
          >
            Delete Account
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Suspended Artists" subtitle={`${suspended.length} suspended accounts`} />
      <DataTable data={suspended} columns={columns} />
    </div>
  );
}
