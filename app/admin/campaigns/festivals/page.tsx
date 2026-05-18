"use client";

import { useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDataStore } from "@/lib/data-store";
import type { FestivalAlert } from "@/lib/types";

const festivals = ["Karva Chauth", "Eid", "Diwali", "Teej", "Navratri", "Bhai Dooj", "Wedding Season"];

export default function FestivalsPage() {
  const { alerts, setAlerts } = useDataStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Partial<FestivalAlert>>({ target: "both", daysBefore: 15 });

  const saveAlert = (status: "draft" | "scheduled") => {
    const alert: FestivalAlert = {
      id: `alert-${Date.now()}`,
      festivalName: form.festivalName ?? "Custom",
      festivalDate: form.festivalDate ?? "",
      sendDate: form.sendDate ?? "",
      daysBefore: form.daysBefore ?? 15,
      target: form.target ?? "both",
      artistMessage: form.artistMessage ?? "",
      userMessage: form.userMessage ?? "",
      status,
    };
    setAlerts((prev) => [...prev, alert]);
    setOpen(false);
  };

  return (
    <div>
      <PageHeader title="Festival Alert Manager" action={<Button onClick={() => setOpen(true)}>Create New Alert</Button>} />
      <div className="space-y-4">
        {alerts.map((a) => (
          <Card key={a.id}>
            <CardContent className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold">{a.festivalName}</h3>
                  <p className="text-sm text-gray-500">Festival: {a.festivalDate} · Send: {a.sendDate} ({a.daysBefore} days before)</p>
                  <p className="text-sm text-gray-600">Target: {a.target}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div className="rounded-lg bg-gray-50 p-3 text-sm">
                  <p className="font-medium text-gray-700">Artist message</p>
                  <p className="text-gray-600">{a.artistMessage}</p>
                </div>
                {a.userMessage && (
                  <div className="rounded-lg bg-gray-50 p-3 text-sm">
                    <p className="font-medium text-gray-700">User message</p>
                    <p className="text-gray-600">{a.userMessage}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Create Festival Alert</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Festival</Label>
              <Select onValueChange={(v) => setForm((f) => ({ ...f, festivalName: v }))}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Select festival" /></SelectTrigger>
                <SelectContent>
                  {festivals.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Festival date</Label>
              <Input type="date" className="mt-1" onChange={(e) => setForm((f) => ({ ...f, festivalDate: e.target.value }))} />
            </div>
            <div>
              <Label>Days before to send</Label>
              <Input type="number" className="mt-1" defaultValue={15} onChange={(e) => setForm((f) => ({ ...f, daysBefore: Number(e.target.value) }))} />
            </div>
            <div>
              <Label>Artist message</Label>
              <Textarea className="mt-1" onChange={(e) => setForm((f) => ({ ...f, artistMessage: e.target.value }))} />
            </div>
            <div>
              <Label>User message</Label>
              <Textarea className="mt-1" onChange={(e) => setForm((f) => ({ ...f, userMessage: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => saveAlert("draft")}>Save as Draft</Button>
            <Button onClick={() => saveAlert("scheduled")}>Schedule Alert</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
