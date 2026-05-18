"use client";

import { useAdmin } from "@/lib/admin-context";

export function RoleGuard({
  children,
  fallback = null,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const { isSuperAdmin } = useAdmin();
  if (!isSuperAdmin) return <>{fallback}</>;
  return <>{children}</>;
}
