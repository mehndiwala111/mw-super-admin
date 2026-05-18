"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { MetricCard } from "@/components/admin/MetricCard";
import { DirectLeadCard } from "@/components/admin/DirectLeadCard";
import { AssignArtistModal } from "@/components/admin/AssignArtistModal";
import { AdminActionModal } from "@/components/admin/AdminActionModal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDataStore } from "@/lib/data-store";
import { useAdmin } from "@/lib/admin-context";
import type { DirectLead } from "@/lib/types";
import { Inbox, CalendarCheck, BarChart3 } from "lucide-react";

function startOfMonth(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
}

function endOfMonth(d: Date): string {
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  return last.toISOString().slice(0, 10);
}

export default function DirectLeadsPage() {
  const { directLeads, assignDirectLead, closeDirectLead } = useDataStore();
  const { admin } = useAdmin();

  const [city, setCity] = useState("all");
  const [occasion, setOccasion] = useState("all");
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const [modalLead, setModalLead] = useState<DirectLead | null>(null);
  const [reassignMode, setReassignMode] = useState(false);
  const [closeLead, setCloseLead] = useState<DirectLead | null>(null);
  const [closeNote, setCloseNote] = useState("");
  const [banner, setBanner] = useState<string | null>(null);

  const todayStr = new Date().toISOString().slice(0, 10);
  const monthStart = startOfMonth(new Date());
  const monthEnd = endOfMonth(new Date());

  const occasions = useMemo(
    () => [...new Set(directLeads.map((l) => l.occasion))].sort(),
    [directLeads]
  );
  const cities = useMemo(
    () => [...new Set(directLeads.map((l) => l.city))].sort(),
    [directLeads]
  );

  const filtered = useMemo(() => {
    return directLeads
      .filter((l) => {
        if (city !== "all" && l.city !== city) return false;
        if (occasion !== "all" && l.occasion !== occasion) return false;
        if (status !== "all" && l.status !== status) return false;
        if (dateFrom && l.createdAt.slice(0, 10) < dateFrom) return false;
        if (dateTo && l.createdAt.slice(0, 10) > dateTo) return false;
        if (search.trim()) {
          const q = search.trim().toLowerCase();
          const phoneDigits = l.phone.replace(/\D/g, "");
          const qDigits = q.replace(/\D/g, "");
          if (
            !l.clientName.toLowerCase().includes(q) &&
            !(qDigits && phoneDigits.includes(qDigits))
          ) {
            return false;
          }
        }
        return true;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }, [directLeads, city, occasion, status, search, dateFrom, dateTo]);

  const unassignedCount = directLeads.filter((l) => l.status === "unassigned").length;
  const assignedToday = directLeads.filter(
    (l) =>
      l.status === "assigned" &&
      l.assignedAt &&
      l.assignedAt.slice(0, 10) === todayStr
  ).length;
  const totalThisMonth = directLeads.filter((l) => {
    const d = l.createdAt.slice(0, 10);
    return d >= monthStart && d <= monthEnd;
  }).length;

  const openAssign = (lead: DirectLead, reassign: boolean) => {
    setModalLead(lead);
    setReassignMode(reassign);
  };

  const handleAssign = ({
    artistId,
    artistName,
    note,
    isReassign,
  }: {
    artistId: string;
    artistName: string;
    note: string;
    isReassign: boolean;
  }) => {
    if (!modalLead) return;
    assignDirectLead({
      leadId: modalLead.id,
      artistId,
      artistName,
      adminName: admin.name,
      leadCity: modalLead.city,
      note,
      isReassign,
    });
    const lead = modalLead;
    setModalLead(null);
    setBanner(
      `WhatsApp queued for ${artistName}: “New lead assigned by MehndiWalaa Admin. Client: ${lead.clientName}, City: ${lead.city}, Occasion: ${lead.occasion}. Check your dashboard.”`
    );
    window.setTimeout(() => setBanner(null), 8000);
  };

  return (
    <div>
      <PageHeader
        title="Direct Leads"
        subtitle="Homepage “Send Enquiry to MehndiWalaa” — assign manually to artists"
      />

      {banner && (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {banner}
        </div>
      )}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label="Unassigned Leads"
          value={unassignedCount}
          icon={Inbox}
        />
        <MetricCard
          label="Assigned Today"
          value={assignedToday}
          icon={CalendarCheck}
        />
        <MetricCard
          label="Total This Month"
          value={totalThisMonth}
          icon={BarChart3}
        />
      </div>

      <div className="mb-6 flex flex-wrap items-end gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <div>
          <Label className="text-xs text-gray-500">City</Label>
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger className="mt-1 w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {cities.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs text-gray-500">Occasion</Label>
          <Select value={occasion} onValueChange={setOccasion}>
            <SelectTrigger className="mt-1 w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {occasions.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs text-gray-500">From</Label>
          <Input
            type="date"
            className="mt-1 w-40"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
          />
        </div>
        <div>
          <Label className="text-xs text-gray-500">To</Label>
          <Input
            type="date"
            className="mt-1 w-40"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
          />
        </div>
        <div>
          <Label className="text-xs text-gray-500">Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="mt-1 w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="unassigned">Unassigned</SelectItem>
              <SelectItem value="assigned">Assigned</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-[200px] flex-1">
          <Label className="text-xs text-gray-500">Search</Label>
          <Input
            className="mt-1"
            placeholder="Client name or phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((lead) => (
          <DirectLeadCard
            key={lead.id}
            lead={lead}
            onAssign={() => openAssign(lead, false)}
            onReassign={() => openAssign(lead, true)}
            onClose={() => {
              setCloseLead(lead);
              setCloseNote("");
            }}
          />
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-sm text-gray-500">No leads match your filters.</p>
        )}
      </div>

      <AssignArtistModal
        open={!!modalLead}
        onOpenChange={(o) => !o && setModalLead(null)}
        lead={modalLead}
        isReassign={reassignMode}
        onAssign={handleAssign}
      />

      <AdminActionModal
        open={!!closeLead}
        onOpenChange={(o) => !o && setCloseLead(null)}
        title="Close lead"
        message={`Close lead ${closeLead?.id} for ${closeLead?.clientName}? You can add an optional note for records.`}
        confirmLabel="Close Lead"
        confirmVariant="destructive"
        showReason
        customNote={closeNote}
        onCustomNoteChange={setCloseNote}
        onConfirm={() => {
          if (closeLead) {
            closeDirectLead(closeLead.id, closeNote || undefined);
            setCloseLead(null);
            setCloseNote("");
          }
        }}
      />
    </div>
  );
}
