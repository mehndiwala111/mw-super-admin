import type { AssignmentLogEntry } from "../types";
import { sampleLeads } from "./leads";

/** Seed rows + any direct-lead assignments are appended at runtime via data store */
export const initialAssignmentLog: AssignmentLogEntry[] = [
  ...sampleLeads.slice(0, 12).map((l, i) => ({
    id: `assign-seed-${i}`,
    leadId: l.id,
    artistName: ["Ritu Verma", "Meera Singh", "Nisha Kapoor"][i % 3],
    city: l.city,
    assignedBy: i % 2 === 0 ? "System (auto)" : "Rahul Mehta",
    assignedAt: l.date,
    method: i % 2 === 0 ? "Auto-match" : "Manual",
  })),
  {
    id: "assign-dl-1",
    leadId: "DL-2026-0517-003",
    artistName: "Meera Singh",
    city: "Jaipur",
    assignedBy: "Priya Sharma",
    assignedAt: "2026-05-17T14:00:00",
    method: "Direct (admin)",
  },
  {
    id: "assign-dl-2",
    leadId: "DL-2026-0517-004",
    artistName: "Ritu Verma",
    city: "Delhi",
    assignedBy: "Priya Sharma",
    assignedAt: "2026-05-17T09:00:00",
    method: "Direct (admin)",
  },
  {
    id: "assign-dl-3",
    leadId: "DL-2026-0513-011",
    artistName: "Aarti Meena",
    city: "Jaipur",
    assignedBy: "Priya Sharma",
    assignedAt: "2026-05-13T15:00:00",
    method: "Direct (admin) — Reassign",
  },
];
