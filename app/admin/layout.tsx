"use client";

import { useState } from "react";
import { AdminProvider } from "@/lib/admin-context";
import { DataStoreProvider } from "@/lib/data-store";
import { Sidebar } from "@/components/admin/Sidebar";
import { Header } from "@/components/admin/Header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <AdminProvider>
      <DataStoreProvider>
        <div className="min-h-screen">
          <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
          <div className="lg:pl-[260px]">
            <Header onMenuClick={() => setMobileOpen(true)} />
            <main className="p-4 lg:p-6">{children}</main>
          </div>
        </div>
      </DataStoreProvider>
    </AdminProvider>
  );
}
