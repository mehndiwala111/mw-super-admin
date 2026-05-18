"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataTable, Column } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { AdminActionModal } from "@/components/admin/AdminActionModal";
import { useDataStore } from "@/lib/data-store";
import { formatCurrency } from "@/lib/utils";
import type { Artist } from "@/lib/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MoreHorizontal, Star, BadgeCheck } from "lucide-react";

export default function AllArtistsPage() {
  const { artists, updateArtist } = useDataStore();
  const [city, setCity] = useState("all");
  const [plan, setPlan] = useState("all");
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [suspendTarget, setSuspendTarget] = useState<Artist | null>(null);
  const [suspendReason, setSuspendReason] = useState("");

  const filtered = useMemo(() => {
    return artists.filter((a) => {
      if (a.status === "pending") return false;
      if (city !== "all" && a.city !== city) return false;
      if (plan !== "all" && a.plan !== plan) return false;
      if (status !== "all" && a.status !== status) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!a.name.toLowerCase().includes(q) && !(a.uniqueId?.toLowerCase().includes(q))) return false;
      }
      return true;
    });
  }, [artists, city, plan, status, search]);

  const columns: Column<Artist>[] = [
    { key: "id", header: "Artist ID", sortable: true, sortValue: (r) => r.uniqueId ?? r.id, render: (r) => r.uniqueId ?? "—" },
    { key: "name", header: "Name", sortable: true, sortValue: (r) => r.name, render: (r) => r.name },
    { key: "city", header: "City", sortable: true, sortValue: (r) => r.city, render: (r) => r.city },
    { key: "plan", header: "Plan", render: (r) => r.plan },
    { key: "leads", header: "Leads Used", sortable: true, sortValue: (r) => r.leadsUsed, render: (r) => r.leadsUsed },
    { key: "wallet", header: "Wallet", sortable: true, sortValue: (r) => r.walletBalance, render: (r) => formatCurrency(r.walletBalance) },
    { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status === "active" ? "active" : "suspended"} /> },
    { key: "verified", header: "Verified", render: (r) => r.verified ? <BadgeCheck className="h-4 w-4 text-success" /> : "—" },
    { key: "recommended", header: "Recommended", render: (r) => r.recommended ? <Star className="h-4 w-4 fill-accent text-accent" /> : "—" },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => updateArtist(r.id, { verified: !r.verified })}>
              Toggle Verified
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => updateArtist(r.id, { recommended: !r.recommended })}>
              Toggle Recommended
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSuspendTarget(r)}>Suspend Artist</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="All Artists" subtitle={`${filtered.length} artists`} />
      <div className="mb-4 flex flex-wrap gap-3">
        <Select value={city} onValueChange={setCity}>
          <SelectTrigger className="w-36"><SelectValue placeholder="City" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Cities</SelectItem>
            {[...new Set(artists.map((a) => a.city))].map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={plan} onValueChange={setPlan}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Plan" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Plans</SelectItem>
            {["Free", "Starter", "Professional", "Premium"].map((p) => (
              <SelectItem key={p} value={p}>{p}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
        <Input placeholder="Search name/ID..." className="max-w-xs" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <DataTable data={filtered} columns={columns} />
      <AdminActionModal
        open={!!suspendTarget}
        onOpenChange={(o) => !o && setSuspendTarget(null)}
        title="Suspend Artist"
        message={`Suspend ${suspendTarget?.name}? They will be removed from search immediately.`}
        confirmLabel="Suspend"
        confirmVariant="destructive"
        showReason
        reasonOptions={["Policy violation", "Fake leads", "Inappropriate content", "Other"]}
        reason={suspendReason}
        onReasonChange={setSuspendReason}
        onConfirm={() => {
          if (suspendTarget) {
            updateArtist(suspendTarget.id, {
              status: "suspended",
              suspensionReason: suspendReason,
              suspendedAt: new Date().toISOString().split("T")[0],
              suspendedBy: "Priya Sharma",
            });
            setSuspendTarget(null);
          }
        }}
      />
    </div>
  );
}
