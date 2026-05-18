"use client";

import { useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useDataStore } from "@/lib/data-store";
import { formatCurrency } from "@/lib/utils";
import { AdminActionModal } from "@/components/admin/AdminActionModal";

export default function CommissionPage() {
  const { cityTiers } = useDataStore();
  const [commission, setCommission] = useState(5);
  const [allBookings, setAllBookings] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div>
      <PageHeader title="Commission Config" subtitle="Platform commission and lead pricing" />
      <Card className="max-w-2xl">
        <CardContent className="space-y-6 p-6">
          <div>
            <Label>Platform Commission %</Label>
            <Input type="number" className="mt-1 max-w-xs" value={commission} onChange={(e) => setCommission(Number(e.target.value))} />
            <p className="mt-1 text-xs text-gray-500">e.g., 5% of invoice value</p>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Commission applies to all bookings</Label>
              <p className="text-xs text-gray-500">Off = gateway bookings only</p>
            </div>
            <Switch checked={allBookings} onCheckedChange={setAllBookings} />
          </div>
          <div>
            <Label className="mb-2 block">City-tier lead pricing</Label>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>City Tier</TableHead>
                  <TableHead>Lead Cost (₹)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cityTiers.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>{t.tier}</TableCell>
                    <TableCell>{formatCurrency(t.leadCost)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <Button onClick={() => setConfirmOpen(true)}>Save Changes</Button>
        </CardContent>
      </Card>
      <AdminActionModal
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Save Commission Settings"
        message="Apply updated commission and lead pricing across the platform?"
        onConfirm={() => setConfirmOpen(false)}
      />
    </div>
  );
}
