"use client";

import { Bell, Shield } from "lucide-react";
import { useAdmin } from "@/lib/admin-context";
import { MobileMenuButton } from "./Sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { AdminRole } from "@/lib/types";

const notifications = [
  { id: "1", title: "5 pending artist approvals", message: "Review new registrations", time: "2m ago" },
  { id: "2", title: "3 open fake lead reports", message: "Requires resolution", time: "15m ago" },
  { id: "3", title: "Wallet low balance alert", message: "Artist MW-DEL-004 below ₹1000", time: "1h ago" },
];

export function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const { admin, setRole, isSuperAdmin } = useAdmin();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-100 bg-white px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <MobileMenuButton onClick={onMenuClick} />
        <span className="hidden text-sm font-semibold text-primary lg:inline">
          MehndiWalaa Admin
        </span>
      </div>
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" className="relative rounded-lg p-2 hover:bg-gray-100">
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-danger" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="border-b px-3 py-2 text-sm font-semibold">Notifications</div>
            {notifications.map((n) => (
              <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-1 py-3">
                <span className="font-medium">{n.title}</span>
                <span className="text-xs text-gray-500">{n.message}</span>
                <span className="text-xs text-gray-400">{n.time}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="hidden items-center gap-2 sm:flex">
          <Select
            value={admin.role}
            onValueChange={(v) => setRole(v as AdminRole)}
          >
            <SelectTrigger className="h-8 w-[130px] text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="super_admin">Super Admin</SelectItem>
              <SelectItem value="sub_admin">Sub Admin</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">{admin.name}</p>
            <Badge
              variant="secondary"
              className="mt-0.5 gap-1 bg-violet-100 text-violet-800 hover:bg-violet-100"
            >
              <Shield className="h-3 w-3" />
              {isSuperAdmin ? "Super Admin" : "Sub Admin"}
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}
