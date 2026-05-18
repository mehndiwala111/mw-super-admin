"use client";

import { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useDataStore } from "@/lib/data-store";
import { formatCurrency } from "@/lib/utils";
import type { DirectLead, Artist } from "@/lib/types";
import { Star } from "lucide-react";

interface AssignArtistModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead: DirectLead | null;
  isReassign: boolean;
  onAssign: (args: {
    artistId: string;
    artistName: string;
    note: string;
    isReassign: boolean;
  }) => void;
}

export function AssignArtistModal({
  open,
  onOpenChange,
  lead,
  isReassign,
  onAssign,
}: AssignArtistModalProps) {
  const { artists } = useDataStore();
  const [sameCityOnly, setSameCityOnly] = useState(true);
  const [search, setSearch] = useState("");
  const [note, setNote] = useState("");

  const eligible = useMemo(() => {
    if (!lead) return [];
    return artists.filter(
      (a) =>
        a.status === "active" &&
        (!sameCityOnly || a.city === lead.city)
    );
  }, [artists, lead, sameCityOnly]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return eligible;
    return eligible.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.brandName.toLowerCase().includes(q) ||
        (a.uniqueId?.toLowerCase().includes(q) ?? false)
    );
  }, [eligible, search]);

  const results = filtered.slice(0, 5);
  const noResultsInCity = sameCityOnly && eligible.length === 0 && lead;

  const handleSelect = (artist: Artist) => {
    if (!lead) return;
    onAssign({
      artistId: artist.id,
      artistName: artist.name,
      note: note.trim(),
      isReassign,
    });
    setNote("");
    setSearch("");
    setSameCityOnly(true);
    onOpenChange(false);
  };

  if (!lead) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) {
          setNote("");
          setSearch("");
        }
        onOpenChange(o);
      }}
    >
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isReassign ? "Reassign lead" : "Assign to artist"}</DialogTitle>
          <DialogDescription>
            Lead appears in the artist&apos;s live leads feed. A WhatsApp notification is queued when you confirm.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-xl border border-gray-100 bg-gray-50/80 p-4 text-sm">
          <p className="font-semibold text-gray-900">{lead.clientName}</p>
          <p className="text-gray-600">
            {lead.city}
            {lead.locality ? ` · ${lead.locality}` : ""} · {lead.occasion}
          </p>
          {(lead.budgetMin != null || lead.budgetMax != null) && (
            <p className="mt-1 text-gray-600">
              Budget:{" "}
              {lead.budgetMin != null && lead.budgetMax != null
                ? `${formatCurrency(lead.budgetMin)} – ${formatCurrency(lead.budgetMax)}`
                : "—"}
            </p>
          )}
          {lead.preferredDate && (
            <p className="text-gray-600">Preferred date: {lead.preferredDate}</p>
          )}
        </div>

        {isReassign && lead.assignedArtistName && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
            <strong>Previously assigned (no response):</strong> {lead.assignedArtistName}
            {lead.assignedAt && (
              <span className="text-amber-800/80">
                {" "}
                · since {new Date(lead.assignedAt).toLocaleString()}
              </span>
            )}
          </div>
        )}

        <div className="space-y-3">
          <div>
            <Label htmlFor="artist-search">Search artists</Label>
            <Input
              id="artist-search"
              className="mt-1"
              placeholder="Name or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
            <Checkbox
              checked={sameCityOnly}
              onCheckedChange={(v) => setSameCityOnly(v === true)}
            />
            Same city as lead ({lead.city}) — default
          </label>
        </div>

        {noResultsInCity && (
          <p className="rounded-lg border border-amber-100 bg-amber-50/80 px-3 py-2 text-sm text-amber-900">
            No active artists in this city. Remove the city filter to search all cities.
          </p>
        )}

        <div>
          <Label className="text-gray-600">Matching artists (max 5)</Label>
          <ul className="mt-2 space-y-2">
            {results.map((artist) => (
              <li
                key={artist.id}
                className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-primary">
                  {artist.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-gray-900">{artist.name}</p>
                  <p className="truncate text-xs text-gray-500">
                    {artist.city} · {formatCurrency(artist.walletBalance)}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="text-[10px]">
                      {artist.plan}
                    </Badge>
                    {artist.rating != null && (
                      <span className="flex items-center gap-0.5 text-xs text-gray-600">
                        <Star className="h-3 w-3 fill-accent text-accent" />
                        {artist.rating.toFixed(1)}
                      </span>
                    )}
                  </div>
                </div>
                <Button size="sm" onClick={() => handleSelect(artist)}>
                  Select
                </Button>
              </li>
            ))}
          </ul>
          {results.length === 0 && !noResultsInCity && (
            <p className="py-4 text-center text-sm text-gray-500">No artists match your search.</p>
          )}
        </div>

        <div>
          <Label htmlFor="artist-note">Add a note for artist (optional)</Label>
          <Textarea
            id="artist-note"
            className="mt-1"
            rows={3}
            placeholder="e.g., Client needs bridal mehndi for 3 people"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
