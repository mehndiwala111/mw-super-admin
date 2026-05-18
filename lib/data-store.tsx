"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { initialArtists } from "./mock-data/artists";
import { initialFakeReports, initialRefunds } from "./mock-data/leads";
import { initialPlans, initialCityTiers } from "./mock-data/plans";
import { initialSubAdmins } from "./mock-data/subAdmins";
import { initialFestivalAlerts } from "./mock-data/alerts";
import { initialContentImages, initialContentVideos } from "./mock-data/content";
import { initialDirectLeads } from "./mock-data/directLeads";
import { initialAssignmentLog } from "./mock-data/assignmentLog";
import type {
  Artist,
  FakeLeadReport,
  Refund,
  SubscriptionPlan,
  FestivalAlert,
  SubAdmin,
  ContentImage,
  ContentVideo,
  CityTier,
  DirectLead,
  AssignmentLogEntry,
} from "./types";

interface DataStoreValue {
  artists: Artist[];
  fakeReports: FakeLeadReport[];
  refunds: Refund[];
  plans: SubscriptionPlan[];
  cityTiers: CityTier[];
  subAdmins: SubAdmin[];
  alerts: FestivalAlert[];
  images: ContentImage[];
  videos: ContentVideo[];
  directLeads: DirectLead[];
  assignmentLog: AssignmentLogEntry[];
  updateArtist: (id: string, patch: Partial<Artist>) => void;
  setArtists: React.Dispatch<React.SetStateAction<Artist[]>>;
  setFakeReports: React.Dispatch<React.SetStateAction<FakeLeadReport[]>>;
  setRefunds: React.Dispatch<React.SetStateAction<Refund[]>>;
  setImages: React.Dispatch<React.SetStateAction<ContentImage[]>>;
  setVideos: React.Dispatch<React.SetStateAction<ContentVideo[]>>;
  setPlans: React.Dispatch<React.SetStateAction<SubscriptionPlan[]>>;
  setAlerts: React.Dispatch<React.SetStateAction<FestivalAlert[]>>;
  setSubAdmins: React.Dispatch<React.SetStateAction<SubAdmin[]>>;
  setDirectLeads: React.Dispatch<React.SetStateAction<DirectLead[]>>;
  assignDirectLead: (args: {
    leadId: string;
    artistId: string;
    artistName: string;
    adminName: string;
    leadCity: string;
    note?: string;
    isReassign: boolean;
  }) => void;
  closeDirectLead: (leadId: string, note?: string) => void;
}

const DataStoreContext = createContext<DataStoreValue | null>(null);

export function DataStoreProvider({ children }: { children: React.ReactNode }) {
  const [artists, setArtists] = useState(initialArtists);
  const [fakeReports, setFakeReports] = useState(initialFakeReports);
  const [refunds, setRefunds] = useState(initialRefunds);
  const [plans, setPlans] = useState(initialPlans);
  const [cityTiers] = useState(initialCityTiers);
  const [subAdmins, setSubAdmins] = useState(initialSubAdmins);
  const [alerts, setAlerts] = useState(initialFestivalAlerts);
  const [images, setImages] = useState(initialContentImages);
  const [videos, setVideos] = useState(initialContentVideos);
  const [directLeads, setDirectLeads] = useState(initialDirectLeads);
  const [assignmentLog, setAssignmentLog] = useState(initialAssignmentLog);

  const updateArtist = useCallback((id: string, patch: Partial<Artist>) => {
    setArtists((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...patch } : a))
    );
  }, []);

  const assignDirectLead = useCallback(
    ({
      leadId,
      artistId,
      artistName,
      adminName,
      leadCity,
      note,
      isReassign,
    }: {
      leadId: string;
      artistId: string;
      artistName: string;
      adminName: string;
      leadCity: string;
      note?: string;
      isReassign: boolean;
    }) => {
      const now = new Date().toISOString();
      const assignedAtDisplay = now.slice(0, 16).replace("T", " ");

      setDirectLeads((prev) =>
        prev.map((l) => {
          if (l.id !== leadId) return l;
          const next: DirectLead = {
            ...l,
            status: "assigned",
            assignedArtistId: artistId,
            assignedArtistName: artistName,
            assignedAt: now,
            artistNote: note,
            artistAcknowledged: false,
            hoursNoResponse: undefined,
          };
          if (isReassign && l.assignedArtistName) {
            next.previousArtistName = l.assignedArtistName;
            next.previousAssignedAt = l.assignedAt;
          }
          return next;
        })
      );
      setAssignmentLog((prev) => [
        {
          id: `assign-${Date.now()}`,
          leadId,
          artistName,
          city: leadCity,
          assignedBy: adminName,
          assignedAt: assignedAtDisplay,
          method: isReassign ? "Direct (admin) — Reassign" : "Direct (admin)",
        },
        ...prev,
      ]);
    },
    []
  );

  const closeDirectLead = useCallback((leadId: string, note?: string) => {
    setDirectLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? { ...l, status: "closed" as const, closedNote: note }
          : l
      )
    );
  }, []);

  return (
    <DataStoreContext.Provider
      value={{
        artists,
        fakeReports,
        refunds,
        plans,
        cityTiers,
        subAdmins,
        alerts,
        images,
        videos,
        directLeads,
        assignmentLog,
        updateArtist,
        setArtists,
        setFakeReports,
        setRefunds,
        setImages,
        setVideos,
        setPlans,
        setAlerts,
        setSubAdmins,
        setDirectLeads,
        assignDirectLead,
        closeDirectLead,
      }}
    >
      {children}
    </DataStoreContext.Provider>
  );
}

export function useDataStore() {
  const ctx = useContext(DataStoreContext);
  if (!ctx) throw new Error("useDataStore must be used within DataStoreProvider");
  return ctx;
}
