"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { initialArtists } from "./mock-data/artists";
import { initialFakeReports, initialRefunds } from "./mock-data/leads";
import { initialPlans, initialCityTiers } from "./mock-data/plans";
import { initialSubAdmins } from "./mock-data/subAdmins";
import { initialFestivalAlerts } from "./mock-data/alerts";
import { initialContentImages, initialContentVideos } from "./mock-data/content";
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
  updateArtist: (id: string, patch: Partial<Artist>) => void;
  setArtists: React.Dispatch<React.SetStateAction<Artist[]>>;
  setFakeReports: React.Dispatch<React.SetStateAction<FakeLeadReport[]>>;
  setRefunds: React.Dispatch<React.SetStateAction<Refund[]>>;
  setImages: React.Dispatch<React.SetStateAction<ContentImage[]>>;
  setVideos: React.Dispatch<React.SetStateAction<ContentVideo[]>>;
  setPlans: React.Dispatch<React.SetStateAction<SubscriptionPlan[]>>;
  setAlerts: React.Dispatch<React.SetStateAction<FestivalAlert[]>>;
  setSubAdmins: React.Dispatch<React.SetStateAction<SubAdmin[]>>;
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

  const updateArtist = useCallback((id: string, patch: Partial<Artist>) => {
    setArtists((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...patch } : a))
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
        updateArtist,
        setArtists,
        setFakeReports,
        setRefunds,
        setImages,
        setVideos,
        setPlans,
        setAlerts,
        setSubAdmins,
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
