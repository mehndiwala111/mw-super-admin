"use client";

import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useDataStore } from "@/lib/data-store";
import { formatCurrency } from "@/lib/utils";

export default function PlansPage() {
  const { plans, setPlans } = useDataStore();

  const togglePlan = (id: string) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "active" ? "inactive" : "active" }
          : p
      )
    );
  };

  return (
    <div>
      <PageHeader title="Subscription Plans" action={<Button>Add New Plan</Button>} />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plan</TableHead>
                <TableHead>Leads/Month</TableHead>
                <TableHead>Price (₹/mo)</TableHead>
                <TableHead>Free Period</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {plans.map((plan) => (
                <TableRow key={plan.id}>
                  <TableCell className="font-medium">{plan.name}</TableCell>
                  <TableCell>{plan.leadsPerMonth}</TableCell>
                  <TableCell>{formatCurrency(plan.price)}</TableCell>
                  <TableCell>{plan.freePeriod ?? "—"}</TableCell>
                  <TableCell><StatusBadge status={plan.status === "active" ? "active" : "inactive"} /></TableCell>
                  <TableCell className="flex gap-2">
                    <Button size="sm" variant="outline">Edit</Button>
                    <Switch checked={plan.status === "active"} onCheckedChange={() => togglePlan(plan.id)} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card className="mt-6 max-w-xl">
        <CardContent className="space-y-4 p-6">
          <h3 className="font-semibold">Pay-Per-Lead Add-On</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Min price (₹)</Label>
              <Input type="number" defaultValue={100} className="mt-1" />
            </div>
            <div>
              <Label>Max price (₹)</Label>
              <Input type="number" defaultValue={500} className="mt-1" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <Label>Enable pay-per-lead</Label>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
