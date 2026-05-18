"use client";

import { useState } from "react";
import { Eye, ChevronDown, ChevronUp, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, maskPhone, timeAgo } from "@/lib/utils";
import type { DirectLead } from "@/lib/types";

function needsNoResponseReassign(lead: DirectLead): boolean {
  if (lead.status !== "assigned" || lead.artistAcknowledged) return false;
  if (lead.hoursNoResponse != null) return lead.hoursNoResponse >= 2;
  if (!lead.assignedAt) return false;
  const hours = (Date.now() - new Date(lead.assignedAt).getTime()) / 3_600_000;
  return hours >= 2;
}

interface DirectLeadCardProps {
  lead: DirectLead;
  onAssign: () => void;
  onReassign: () => void;
  onClose: () => void;
}

export function DirectLeadCard({ lead, onAssign, onReassign, onClose }: DirectLeadCardProps) {
  const [phoneVisible, setPhoneVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const showReassign = needsNoResponseReassign(lead);

  return (
    <Card className="rounded-xl border border-gray-100 shadow-sm">
      <CardContent className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="font-mono text-xs text-gray-500">
              {lead.id} · {timeAgo(lead.createdAt)}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-gray-900">{lead.clientName}</h3>
              <div className="flex items-center gap-1 text-sm text-gray-700">
                <span className="font-mono">
                  {phoneVisible ? lead.phone : maskPhone(lead.phone)}
                </span>
                <button
                  type="button"
                  className="rounded p-1 text-primary hover:bg-violet-50"
                  aria-label={phoneVisible ? "Hide phone" : "View phone"}
                  onClick={() => setPhoneVisible((v) => !v)}
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              {lead.city}
              {lead.locality ? ` · ${lead.locality}` : ""}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium text-gray-800">Occasion:</span> {lead.occasion}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <StatusBadge status={lead.status} />
            {showReassign && (
              <Badge variant="outline" className="border-amber-300 bg-amber-50 text-amber-900">
                <AlertTriangle className="mr-1 inline h-3 w-3" />
                No Response — Reassign
              </Badge>
            )}
          </div>
        </div>

        {(lead.budgetMin != null || lead.budgetMax != null) && (
          <p className="mt-2 text-sm text-gray-600">
            <span className="font-medium">Budget:</span>{" "}
            {lead.budgetMin != null && lead.budgetMax != null
              ? `${formatCurrency(lead.budgetMin)} – ${formatCurrency(lead.budgetMax)}`
              : "—"}
          </p>
        )}
        {lead.preferredDate && (
          <p className="text-sm text-gray-600">
            <span className="font-medium">Preferred date:</span> {lead.preferredDate}
          </p>
        )}
        {lead.notes && (
          <p className="mt-2 text-sm text-gray-600">
            <span className="font-medium">Notes:</span> {lead.notes}
          </p>
        )}

        {lead.status === "assigned" && lead.assignedArtistName && (
          <div className="mt-3 rounded-lg border border-emerald-100 bg-emerald-50/60 px-3 py-2 text-sm">
            <span className="font-medium text-emerald-900">Assigned to:</span>{" "}
            {lead.assignedArtistName}
            {lead.assignedAt && (
              <span className="text-emerald-800/80">
                {" "}
                · {new Date(lead.assignedAt).toLocaleDateString()}
              </span>
            )}
            {lead.previousArtistName && (
              <p className="mt-1 text-xs text-gray-600">
                Previously: {lead.previousArtistName}
                {lead.previousAssignedAt &&
                  ` (${new Date(lead.previousAssignedAt).toLocaleString()})`}
              </p>
            )}
          </div>
        )}

        {expanded && (
          <div className="mt-3 border-t border-gray-100 pt-3 text-sm text-gray-600">
            <p>
              <span className="font-medium">Full lead ID:</span> {lead.id}
            </p>
            <p>
              <span className="font-medium">Created:</span>{" "}
              {new Date(lead.createdAt).toLocaleString()}
            </p>
            {lead.artistNote && (
              <p className="mt-1">
                <span className="font-medium">Note to artist:</span> {lead.artistNote}
              </p>
            )}
            {lead.status === "closed" && lead.closedNote && (
              <p className="mt-1">
                <span className="font-medium">Close note:</span> {lead.closedNote}
              </p>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {lead.status !== "closed" &&
            (showReassign ? (
              <Button size="sm" variant="default" onClick={onReassign}>
                Reassign
              </Button>
            ) : (
              <Button size="sm" onClick={onAssign}>
                Assign to Artist
              </Button>
            ))}
          {lead.status !== "closed" && (
            <Button size="sm" variant="outline" onClick={onClose}>
              Close Lead
            </Button>
          )}
          <Button
            size="sm"
            variant="ghost"
            className="gap-1"
            onClick={() => setExpanded((e) => !e)}
          >
            {expanded ? (
              <>
                Hide details <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                View Full Details <ChevronDown className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
