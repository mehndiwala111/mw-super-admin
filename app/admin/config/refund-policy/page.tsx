"use client";

import { useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { RefundPolicyRule } from "@/lib/types";
import { Plus, Trash2 } from "lucide-react";

const defaultRules: RefundPolicyRule[] = [
  { id: "1", condition: "more_than", hours: 24, refundType: "full" },
  { id: "2", condition: "less_than", hours: 24, refundType: "half" },
];

export default function RefundPolicyPage() {
  const [rules, setRules] = useState(defaultRules);

  return (
    <div>
      <PageHeader title="Cancellation & Refund Policy" subtitle="Automatically enforced on artist and user dashboards" />
      <Card className="max-w-2xl">
        <CardContent className="space-y-4 p-6">
          {rules.map((rule, i) => (
            <div key={rule.id} className="flex flex-wrap items-end gap-3 rounded-lg border border-gray-100 p-4">
              <div className="flex-1">
                <Label>If cancelled</Label>
                <Select value={rule.condition} onValueChange={(v) => {
                  const next = [...rules];
                  next[i] = { ...rule, condition: v as RefundPolicyRule["condition"] };
                  setRules(next);
                }}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="more_than">more than X hours before</SelectItem>
                    <SelectItem value="less_than">less than X hours before</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="w-20">
                <Label>Hours</Label>
                <Input type="number" className="mt-1" value={rule.hours} onChange={(e) => {
                  const next = [...rules];
                  next[i] = { ...rule, hours: Number(e.target.value) };
                  setRules(next);
                }} />
              </div>
              <div className="flex-1">
                <Label>Refund</Label>
                <Select value={rule.refundType} onValueChange={(v) => {
                  const next = [...rules];
                  next[i] = { ...rule, refundType: v as RefundPolicyRule["refundType"] };
                  setRules(next);
                }}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full">Full refund</SelectItem>
                    <SelectItem value="half">50% refund</SelectItem>
                    <SelectItem value="none">No refund</SelectItem>
                    <SelectItem value="custom">Custom %</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setRules(rules.filter((r) => r.id !== rule.id))}>
                <Trash2 className="h-4 w-4 text-danger" />
              </Button>
            </div>
          ))}
          <Button variant="outline" onClick={() => setRules([...rules, { id: String(Date.now()), condition: "more_than", hours: 48, refundType: "full" }])}>
            <Plus className="mr-1 h-4 w-4" /> Add Rule
          </Button>
          <Button className="block">Save Policy</Button>
          <p className="text-xs text-gray-500">This policy applies to both artist and user dashboards and is automatically enforced.</p>
        </CardContent>
      </Card>
    </div>
  );
}
