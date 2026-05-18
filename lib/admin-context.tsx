"use client";

import React, { createContext, useContext, useState } from "react";
import type { AdminRole, AdminUser } from "./types";

const defaultAdmin: AdminUser = {
  id: "admin-1",
  name: "Priya Sharma",
  email: "priya@mehndiwalaa.com",
  role: "super_admin",
};

interface AdminContextValue {
  admin: AdminUser;
  setRole: (role: AdminRole) => void;
  isSuperAdmin: boolean;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser>(defaultAdmin);

  const setRole = (role: AdminRole) => {
    setAdmin((prev) => ({ ...prev, role }));
  };

  return (
    <AdminContext.Provider
      value={{
        admin,
        setRole,
        isSuperAdmin: admin.role === "super_admin",
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
