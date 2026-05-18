"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { AdminActionModal } from "@/components/admin/AdminActionModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useDataStore } from "@/lib/data-store";
import { formatCurrency } from "@/lib/utils";
import type { ContentImage } from "@/lib/types";

export default function ImageQueuePage() {
  const { images, setImages } = useDataStore();
  const [selected, setSelected] = useState<string[]>([]);
  const [rejectTarget, setRejectTarget] = useState<ContentImage | null>(null);
  const [reason, setReason] = useState("");

  const pending = useMemo(() => images.filter((i) => i.status === "pending"), [images]);

  const approve = (id: string) =>
    setImages((prev) => prev.map((i) => (i.id === id ? { ...i, status: "approved" as const } : i)));

  const reject = (id: string) =>
    setImages((prev) => prev.map((i) => (i.id === id ? { ...i, status: "rejected" as const } : i)));

  return (
    <div>
      <PageHeader
        title="Image Queue"
        subtitle={`${pending.length} images pending approval`}
        action={
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => setSelected(pending.map((p) => p.id))}>Select All</Button>
            <Button size="sm" variant="success" onClick={() => selected.forEach(approve)}>Approve All</Button>
            <Button size="sm" variant="destructive">Reject All</Button>
          </div>
        }
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {pending.map((img) => (
          <Card key={img.id}>
            <CardContent className="p-3">
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image src={img.url} alt="" fill className="object-cover" unoptimized />
                <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">🔒 Watermarked</span>
              </div>
              <Link href={`/admin/artists/all`} className="mt-2 block text-sm font-medium text-primary hover:underline">
                {img.artistName}
              </Link>
              <p className="text-xs text-gray-500">{img.uploadDate} · {img.city}</p>
              <p className="text-xs text-gray-600">{img.category} · {formatCurrency(img.priceMin)}–{formatCurrency(img.priceMax)}</p>
              <StatusBadge status="pending" className="mt-1" />
              <div className="mt-2 flex items-center gap-2">
                <Checkbox checked={selected.includes(img.id)} onCheckedChange={() =>
                  setSelected((s) => s.includes(img.id) ? s.filter((x) => x !== img.id) : [...s, img.id])
                } />
                <Button size="sm" variant="success" className="flex-1" onClick={() => approve(img.id)}>Approve</Button>
                <Button size="sm" variant="destructive" className="flex-1" onClick={() => setRejectTarget(img)}>Reject</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <AdminActionModal
        open={!!rejectTarget}
        onOpenChange={(o) => !o && setRejectTarget(null)}
        title="Reject Image"
        message="Select a rejection reason for this portfolio image."
        confirmLabel="Reject"
        confirmVariant="destructive"
        showReason
        reasonOptions={["Low quality", "Not mehndi related", "Copyright concern", "Other"]}
        reason={reason}
        onReasonChange={setReason}
        onConfirm={() => { if (rejectTarget) { reject(rejectTarget.id); setRejectTarget(null); } }}
      />
    </div>
  );
}
