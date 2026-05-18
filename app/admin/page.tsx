"use client";

import Link from "next/link";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Users,
  UserCheck,
  Clock,
  Ban,
  User,
  FileText,
  CalendarCheck,
  AlertTriangle,
} from "lucide-react";
import { MetricCard } from "@/components/admin/MetricCard";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDataStore } from "@/lib/data-store";
import { recentActivity } from "@/lib/mock-data/leads";
import { timeAgo } from "@/lib/utils";

const registrationData = [
  { month: "Dec", count: 12 },
  { month: "Jan", count: 18 },
  { month: "Feb", count: 15 },
  { month: "Mar", count: 22 },
  { month: "Apr", count: 28 },
  { month: "May", count: 19 },
];

const leadVolumeData = [
  { month: "Dec", leads: 145 },
  { month: "Jan", leads: 198 },
  { month: "Feb", leads: 176 },
  { month: "Mar", leads: 234 },
  { month: "Apr", leads: 289 },
  { month: "May", leads: 256 },
];

const planDistribution = [
  { name: "Free", value: 35, color: "#94A3B8" },
  { name: "Starter", value: 28, color: "#7C3AED" },
  { name: "Professional", value: 22, color: "#F59E0B" },
  { name: "Premium", value: 15, color: "#10B981" },
];

export default function DashboardPage() {
  const { artists, fakeReports, images } = useDataStore();
  const pending = artists.filter((a) => a.status === "pending").length;
  const active = artists.filter((a) => a.status === "active").length;
  const suspended = artists.filter((a) => a.status === "suspended").length;
  const openFake = fakeReports.filter((r) => r.status === "open").length;
  const pendingImages = images.filter((i) => i.status === "pending").length;

  return (
    <div>
      <PageHeader
        title="Dashboard Overview"
        subtitle="Platform health and quick actions"
      />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard label="Total Registered Artists" value={artists.length} trend={12} icon={Users} />
        <MetricCard label="Active Artists" value={active} trend={8} icon={UserCheck} />
        <MetricCard label="Pending Approvals" value={pending} trend={-5} icon={Clock} />
        <MetricCard label="Suspended Artists" value={suspended} trend={2} icon={Ban} />
        <MetricCard label="Total Users (OTP verified)" value="12,450" trend={15} icon={User} />
        <MetricCard label="Leads This Month" value="256" trend={11} icon={FileText} />
        <MetricCard label="Bookings Confirmed" value="89" trend={6} icon={CalendarCheck} />
        <MetricCard label="Fake Lead Reports (open)" value={openFake} trend={-3} icon={AlertTriangle} />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/admin/artists/pending">Review Pending Approvals ({pending})</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/admin/leads/fake-reports">Open Fake Lead Queue ({openFake})</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/admin/content/images">Moderate Images ({pendingImages})</Link>
        </Button>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">New Artist Registrations (6 months)</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={registrationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#7C3AED" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="max-h-64 space-y-3 overflow-y-auto">
            {recentActivity.map((a) => (
              <div key={a.id} className="flex gap-3 border-b border-gray-50 pb-3 last:border-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-primary">
                  {a.adminName.charAt(0)}
                </div>
                <div>
                  <p className="text-sm text-gray-800">{a.message}</p>
                  <p className="text-xs text-gray-400">
                    {timeAgo(a.timestamp)} · {a.adminName}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Lead Volume (6 months)</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={leadVolumeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="leads" stroke="#7C3AED" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Subscription Plan Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={planDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90} label>
                  {planDistribution.map((e) => (
                    <Cell key={e.name} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
