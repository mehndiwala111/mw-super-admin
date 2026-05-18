"use client";

import { useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDataStore } from "@/lib/data-store";
import { useAdmin } from "@/lib/admin-context";

export default function FakeReportsPage() {
  const { fakeReports, setFakeReports } = useDataStore();
  const { admin } = useAdmin();
  const [statusFilter, setStatusFilter] = useState("open");

  const resolve = (id: string, status: "resolved" | "dismissed", resolution: string) => {
    setFakeReports((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status, resolvedBy: admin.name, resolution }
          : r
      )
    );
  };

  const open = fakeReports.filter((r) => r.status === "open");
  const resolved = fakeReports.filter((r) => r.status !== "open");

  const ReportCard = ({ report }: { report: typeof fakeReports[0] }) => (
    <Card key={report.id}>
      <CardContent className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="font-mono text-sm text-gray-500">{report.id} · {report.date}</p>
            <h3 className="font-semibold">Reported by: {report.artistName}</h3>
            <p className="text-sm text-gray-600">
              Lead: {report.clientName} · {report.clientCity} · {report.occasion}
            </p>
            <p className="mt-1 text-sm">
              Reason: <strong>{report.reason}</strong>
              {report.reasonText && ` — ${report.reasonText}`}
            </p>
          </div>
          <StatusBadge status={report.status} />
        </div>
        {report.status === "open" && (
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" variant="success" onClick={() => resolve(report.id, "resolved", "Confirmed fake — wallet refund issued")}>
              Confirm Fake
            </Button>
            <Button size="sm" variant="outline" onClick={() => resolve(report.id, "dismissed", "Dismissed by admin")}>
              Dismiss
            </Button>
            <Button size="sm" variant="destructive">Warn User</Button>
            <Button size="sm" variant="ghost">View lead details</Button>
          </div>
        )}
        {report.resolvedBy && (
          <p className="mt-2 text-xs text-gray-500">
            {report.resolvedBy} — {report.resolution}
          </p>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div>
      <PageHeader title="Fake Lead Reports" subtitle="Review and resolve artist-submitted reports" />
      <Tabs defaultValue="open">
        <TabsList>
          <TabsTrigger value="open">Open ({open.length})</TabsTrigger>
          <TabsTrigger value="resolved">Resolved History</TabsTrigger>
        </TabsList>
        <div className="my-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="dismissed">Dismissed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <TabsContent value="open" className="space-y-4">
          {open.map((r) => <ReportCard key={r.id} report={r} />)}
        </TabsContent>
        <TabsContent value="resolved" className="space-y-4">
          {resolved.map((r) => <ReportCard key={r.id} report={r} />)}
        </TabsContent>
      </Tabs>
    </div>
  );
}
