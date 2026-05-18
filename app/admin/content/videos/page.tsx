"use client";

import Image from "next/image";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useDataStore } from "@/lib/data-store";

export default function VideoQueuePage() {
  const { videos, setVideos } = useDataStore();
  const pending = videos.filter((v) => v.status === "pending");

  const updateStatus = (id: string, status: "approved" | "rejected") =>
    setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));

  return (
    <div>
      <PageHeader title="Video Queue" subtitle={`${pending.length} videos pending`} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((vid) => (
          <Card key={vid.id}>
            <CardContent className="p-3">
              <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={`https://img.youtube.com/vi/${vid.videoId}/hqdefault.jpg`}
                  alt=""
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <a href={vid.youtubeUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block truncate text-xs text-primary hover:underline">
                {vid.youtubeUrl}
              </a>
              <p className="text-sm font-medium">{vid.artistName}</p>
              <p className="text-xs text-gray-500">{vid.submittedDate}</p>
              <StatusBadge status={vid.status} className="mt-1" />
              {vid.status === "pending" && (
                <div className="mt-2 flex gap-2">
                  <Button size="sm" variant="success" className="flex-1" onClick={() => updateStatus(vid.id, "approved")}>Approve</Button>
                  <Button size="sm" variant="destructive" className="flex-1" onClick={() => updateStatus(vid.id, "rejected")}>Reject</Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
