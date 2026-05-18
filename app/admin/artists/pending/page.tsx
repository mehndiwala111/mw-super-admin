"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { AdminActionModal } from "@/components/admin/AdminActionModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDataStore } from "@/lib/data-store";
import { formatCurrency } from "@/lib/utils";
import type { Artist } from "@/lib/types";
import { Eye, Check, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const rejectionReasons = [
  "Incomplete portfolio",
  "Poor image quality",
  "Invalid contact details",
  "Duplicate account",
  "Other",
];

export default function PendingApprovalsPage() {
  const { artists, updateArtist } = useDataStore();
  const [city, setCity] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [modal, setModal] = useState<{
    type: "approve" | "reject";
    artist: Artist | null;
  }>({ type: "approve", artist: null });
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [viewArtist, setViewArtist] = useState<Artist | null>(null);

  const pending = useMemo(() => {
    return artists.filter((a) => {
      if (a.status !== "pending") return false;
      if (city !== "all" && a.city !== city) return false;
      if (search && !a.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [artists, city, search]);

  const cities = [...new Set(artists.map((a) => a.city))];

  const approve = (artist: Artist) => {
    updateArtist(artist.id, {
      status: "active",
      uniqueId: artist.uniqueId ?? `MW-${artist.city.slice(0, 3).toUpperCase()}-${Date.now().toString().slice(-3)}`,
    });
    setModal({ type: "approve", artist: null });
  };

  const reject = (artist: Artist) => {
    updateArtist(artist.id, { status: "rejected" });
    setModal({ type: "reject", artist: null });
    setReason("");
    setNote("");
  };

  const toggleSelect = (id: string) => {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };

  return (
    <div>
      <PageHeader
        title="Pending Artist Approvals"
        subtitle={`${pending.length} artists awaiting review`}
      />
      <div className="mb-4 flex flex-wrap gap-3">
        <Select value={city} onValueChange={setCity}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="City" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Cities</SelectItem>
            {cities.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          placeholder="Search by name..."
          className="max-w-xs"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {selected.length > 0 && (
        <div className="mb-4 flex gap-2 rounded-lg bg-violet-50 p-3">
          <Button size="sm" variant="success" onClick={() => selected.forEach((id) => {
            const a = artists.find((x) => x.id === id);
            if (a) approve(a);
          })}>
            Approve Selected ({selected.length})
          </Button>
          <Button size="sm" variant="destructive">Reject Selected</Button>
        </div>
      )}
      <div className="space-y-4">
        {pending.map((artist) => (
          <Card key={artist.id}>
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={selected.includes(artist.id)}
                  onCheckedChange={() => toggleSelect(artist.id)}
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold">{artist.name}</h3>
                      <p className="text-sm text-gray-500">{artist.brandName}</p>
                      <p className="text-sm text-gray-600">{artist.city}, {artist.locality}</p>
                    </div>
                    <StatusBadge status="pending" />
                  </div>
                  <div className="mt-3 grid gap-2 text-sm text-gray-600 sm:grid-cols-2">
                    <p>Phone: {artist.phone} | WhatsApp: {artist.whatsapp}</p>
                    <p>Languages: {artist.languages.join(", ")}</p>
                    <p>Experience: {artist.yearsExperience} yrs | Team: {artist.teamSize}</p>
                    <p>Registered: {artist.registrationDate}</p>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {artist.services.map((s) => (
                      <span key={s.name} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs">
                        {s.name}: {formatCurrency(s.minPrice)}–{formatCurrency(s.maxPrice)}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
                    {artist.portfolio.slice(0, 6).map((img) => (
                      <div key={img.id} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                        <Image src={img.url} alt="" fill className="object-cover" unoptimized />
                        <span className="absolute bottom-0 left-0 right-0 bg-black/50 text-center text-[10px] text-white">🔒 Watermarked</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">{artist.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button size="sm" variant="success" onClick={() => setModal({ type: "approve", artist })}>
                      <Check className="mr-1 h-4 w-4" /> Approve
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => setModal({ type: "reject", artist })}>
                      <X className="mr-1 h-4 w-4" /> Reject
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setViewArtist(artist)}>
                      <Eye className="mr-1 h-4 w-4" /> View Full Profile
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <AdminActionModal
        open={modal.type === "approve" && !!modal.artist}
        onOpenChange={(o) => !o && setModal({ type: "approve", artist: null })}
        title="Confirm Approval"
        message={`Are you sure you want to approve ${modal.artist?.name}? This will make their storefront live and activate 5 free leads.`}
        confirmLabel="Confirm"
        confirmVariant="success"
        onConfirm={() => modal.artist && approve(modal.artist)}
      />
      <AdminActionModal
        open={modal.type === "reject" && !!modal.artist}
        onOpenChange={(o) => !o && setModal({ type: "reject", artist: null })}
        title="Reject Artist"
        message={`Reject ${modal.artist?.name}? They will receive a WhatsApp notification with the reason.`}
        confirmLabel="Reject"
        confirmVariant="destructive"
        showReason
        reasonOptions={rejectionReasons}
        reason={reason}
        onReasonChange={setReason}
        customNote={note}
        onCustomNoteChange={setNote}
        onConfirm={() => modal.artist && reject(modal.artist)}
      />
      <Dialog open={!!viewArtist} onOpenChange={() => setViewArtist(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{viewArtist?.name} — Full Profile</DialogTitle>
          </DialogHeader>
          {viewArtist && (
            <pre className="whitespace-pre-wrap text-sm text-gray-600">
              {JSON.stringify(viewArtist, null, 2)}
            </pre>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
