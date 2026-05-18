"use client";

import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { PageHeader } from "@/components/admin/PageHeader";
import { MetricCard } from "@/components/admin/MetricCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Activity, Users, TrendingUp, MapPin } from "lucide-react";

const dauData = [
  { day: "Mon", dau: 420, mau: 3200 },
  { day: "Tue", dau: 480, mau: 3200 },
  { day: "Wed", dau: 510, mau: 3200 },
  { day: "Thu", dau: 490, mau: 3200 },
  { day: "Fri", dau: 550, mau: 3200 },
  { day: "Sat", dau: 620, mau: 3200 },
  { day: "Sun", dau: 580, mau: 3200 },
];

const cityArtists = [
  { city: "Delhi", count: 45 },
  { city: "Jaipur", count: 32 },
  { city: "Ahmedabad", count: 28 },
  { city: "Mumbai", count: 22 },
  { city: "Surat", count: 15 },
];

const revenueData = [
  { month: "Jan", subscriptions: 120, leads: 80, commissions: 45, boosts: 20 },
  { month: "Feb", subscriptions: 140, leads: 95, commissions: 52, boosts: 25 },
  { month: "Mar", subscriptions: 165, leads: 110, commissions: 60, boosts: 30 },
];

const planColors = ["#94A3B8", "#7C3AED", "#F59E0B", "#10B981"];
const planData = [
  { name: "Free", value: 35 },
  { name: "Starter", value: 28 },
  { name: "Pro", value: 22 },
  { name: "Premium", value: 15 },
];

function ChartCard({ title, children, onExport }: { title: string; children: React.ReactNode; onExport?: () => void }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        <Button size="sm" variant="outline" onClick={onExport}>Export CSV</Button>
      </CardHeader>
      <CardContent className="h-64">{children}</CardContent>
    </Card>
  );
}

export default function AnalyticsPage() {
  const [range, setRange] = useState("30");

  return (
    <div>
      <PageHeader
        title="Analytics"
        action={
          <Select value={range} onValueChange={setRange}>
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="custom">Custom range</SelectItem>
            </SelectContent>
          </Select>
        }
      />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard label="DAU" value="580" trend={8} icon={Activity} />
        <MetricCard label="MAU" value="3,200" trend={12} icon={Users} />
        <MetricCard label="OTP Verification Rate" value="78%" trend={3} icon={TrendingUp} />
        <MetricCard label="Lead → Booking Rate" value="34%" trend={-2} icon={MapPin} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ChartCard title="DAU / MAU" onExport={() => {}}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dauData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line dataKey="dau" stroke="#7C3AED" name="DAU" />
              <Line dataKey="mau" stroke="#F59E0B" name="MAU" strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="New Artist Registrations" onExport={() => {}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cityArtists}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="city" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#7C3AED" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Top Cities by Artist Count" onExport={() => {}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cityArtists} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="city" type="category" width={80} />
              <Tooltip />
              <Bar dataKey="count" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Revenue Breakdown" onExport={() => {}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="subscriptions" stackId="a" fill="#7C3AED" />
              <Bar dataKey="leads" stackId="a" fill="#F59E0B" />
              <Bar dataKey="commissions" stackId="a" fill="#10B981" />
              <Bar dataKey="boosts" stackId="a" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Subscription Distribution" onExport={() => {}}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={planData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} label>
                {planData.map((_, i) => (
                  <Cell key={i} fill={planColors[i]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Fake Lead Rate" onExport={() => {}}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={[
              { m: "Jan", rate: 4.2 },
              { m: "Feb", rate: 3.8 },
              { m: "Mar", rate: 3.1 },
              { m: "Apr", rate: 2.9 },
              { m: "May", rate: 2.5 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="m" />
              <YAxis />
              <Tooltip />
              <Line dataKey="rate" stroke="#EF4444" name="Fake lead %" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
