import { StatusBadge } from "./StatusBadge";
import type { Artist } from "@/lib/types";

export function ArtistMiniCard({ artist }: { artist: Pick<Artist, "name" | "city" | "plan" | "brandName"> }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-primary">
        {artist.name.charAt(0)}
      </div>
      <div>
        <p className="font-medium text-gray-900">{artist.name}</p>
        <p className="text-xs text-gray-500">
          {artist.brandName} · {artist.city}
        </p>
        <span className="mt-1 inline-block rounded-full bg-violet-100 px-2 py-0.5 text-xs font-medium text-violet-800">
          {artist.plan}
        </span>
      </div>
    </div>
  );
}
