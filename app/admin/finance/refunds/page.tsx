"use client";

import { useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable, Column } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDataStore } from "@/lib/data-store";
import { formatCurrency } from "@/lib/utils";
import type { Refund } from "@/lib/types";
import { useAdmin } from "@/lib/admin-context";

export default function RefundsPage() {
  const { refunds, setRefunds, artists } = useDataStore();
  const { admin } = useAdmin();
  const [open, setOpen] = useState(false);
  const [artistId, setArtistId] = useState("");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");

  const columns: Column<Refund>[] = [
    { key: "id", header: "Refund ID", render: (r) => r.id },
    { key: "artist", header: "Artist", render: (r) => r.artistName },
    { key: "lead", header: "Lead ID", render: (r) => r.leadId },
    { key: "amount", header: "Amount", render: (r) => formatCurrency(r.amount) },
    { key: "reason", header: "Reason", render: (r) => r.reason },
    { key: "date", header: "Requested", render: (r) => r.requestedDate },
    { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status === "completed" ? "completed" : "pending"} /> },
    { key: "by", header: "Actioned By", render: (r) => r.actionedBy ?? "—" },
  ];

  const issueRefund = () => {
    const artist = artists.find((a) => a.id === artistId);
    if (!artist) return;
    setRefunds((prev) => [
      {
        id: `REF-${String(prev.length + 1).padStart(3, "0")}`,
        artistId,
        artistName: artist.name,
        leadId: "MANUAL",
        amount: Number(amount),
        reason,
        requestedDate: new Date().toISOString().split("T")[0],
        status: "completed",
        actionedBy: admin.name,
      },
      ...prev,
    ]);
    setOpen(false);
    setAmount("");
    setReason("");
  };

  return (
    <div>
      <PageHeader
        title="Wallet Refunds"
        subtitle="Refunds are credited to artist platform wallets (not bank accounts)"
        action={<Button onClick={() => setOpen(true)}>Issue Manual Refund</Button>}
      />
      <DataTable data={refunds} columns={columns} />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Issue Manual Refund</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Artist</Label>
              <Select value={artistId} onValueChange={setArtistId}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Select artist" /></SelectTrigger>
                <SelectContent>
                  {artists.filter((a) => a.status === "active").map((a) => (
                    <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Amount (₹)</Label>
              <Input type="number" className="mt-1" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
            <div>
              <Label>Reason</Label>
              <Input className="mt-1" value={reason} onChange={(e) => setReason(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={issueRefund}>Confirm Refund</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
