"use client";

import { useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import type { DashboardCardConfig } from "@/lib/types";

const cardLabels: { key: keyof DashboardCardConfig; label: string }[] = [
  { key: "leadReceived", label: "Lead Received" },
  { key: "bookingsConfirmed", label: "Bookings Confirmed" },
  { key: "bookingComplete", label: "Booking Complete" },
  { key: "bookingCancel", label: "Booking Cancel" },
  { key: "phoneViews", label: "Phone Number Views" },
  { key: "walletBalance", label: "Wallet Balance" },
  { key: "totalEarnings", label: "Total Earnings" },
];

const defaultConfig: DashboardCardConfig = {
  leadReceived: true,
  bookingsConfirmed: true,
  bookingComplete: true,
  bookingCancel: true,
  phoneViews: true,
  walletBalance: true,
  totalEarnings: true,
};

export default function DashboardCardsPage() {
  const [defaults, setDefaults] = useState(defaultConfig);
  const [override, setOverride] = useState(defaultConfig);

  const ToggleRow = ({
    config,
    setConfig,
  }: {
    config: DashboardCardConfig;
    setConfig: React.Dispatch<React.SetStateAction<DashboardCardConfig>>;
  }) => (
    <div className="space-y-3">
      {cardLabels.map(({ key, label }) => (
        <div key={key} className="flex items-center justify-between rounded-lg border border-gray-100 px-4 py-3">
          <Label>{label}</Label>
          <Switch
            checked={config[key]}
            onCheckedChange={(v) => setConfig((c) => ({ ...c, [key]: v }))}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <PageHeader
        title="Artist Dashboard Card Visibility"
        subtitle="Control which metric cards are visible. Override per artist or set platform defaults."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4 font-semibold">Platform Defaults</h3>
            <ToggleRow config={defaults} setConfig={setDefaults} />
            <Button className="mt-4">Save Defaults</Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4 font-semibold">Per-Artist Override</h3>
            <Input placeholder="Search artist by name or ID..." className="mb-4" />
            <ToggleRow config={override} setConfig={setOverride} />
            <Button className="mt-4">Save Overrides</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
