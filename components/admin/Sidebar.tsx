"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/lib/admin-context";
import { RoleGuard } from "./RoleGuard";
import {
  LayoutDashboard,
  Users,
  Image,
  Video,
  FileWarning,
  Wallet,
  Percent,
  CreditCard,
  Megaphone,
  Settings,
  UserCog,
  BarChart3,
  LogOut,
  ChevronDown,
  X,
  Menu,
  ShoppingBag,
  LayoutGrid,
  FolderOpen,
  Plus,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  {
    label: "Artist Management",
    icon: Users,
    children: [
      { href: "/admin/artists/pending", label: "Pending Approvals" },
      { href: "/admin/artists/all", label: "All Artists" },
      { href: "/admin/artists/suspended", label: "Suspended Artists" },
    ],
  },
  {
    label: "Content Moderation",
    icon: Image,
    children: [
      { href: "/admin/content/images", label: "Image Queue" },
      { href: "/admin/content/videos", label: "Video Queue" },
    ],
  },
  {
    label: "Lead Management",
    icon: FileWarning,
    children: [
      { href: "/admin/leads/fake-reports", label: "Fake Lead Reports" },
      { href: "/admin/leads/assignment-log", label: "Lead Assignment Log" },
      { href: "/admin/leads/direct", label: "Direct Leads" },
    ],
  },
  {
  label: "Store",
  icon: ShoppingBag,
  children: [
    { label: "All Products", href: "/admin/store/products", icon: LayoutGrid },
    { label: "Add Product",  href: "/admin/store/products/add", icon: Plus },
    { label: "Categories",   href: "/admin/store/categories", icon: FolderOpen },
  ],
  },
  {
    label: "Finance & Wallet",
    icon: Wallet,
    children: [
      { href: "/admin/finance/refunds", label: "Wallet Refunds" },
      { href: "/admin/finance/commission", label: "Commission Config" },
      { href: "/admin/finance/plans", label: "Subscription Plans" },
    ],
  },
  {
    label: "Campaigns",
    icon: Megaphone,
    children: [{ href: "/admin/campaigns/festivals", label: "Festival Alert Manager" }],
  },
  {
    label: "Platform Config",
    icon: Settings,
    children: [
      { href: "/admin/config/refund-policy", label: "Cancellation & Refund Policy" },
      { href: "/admin/config/popup", label: "First-Visit Popup Config" },
      { href: "/admin/config/dashboard-cards", label: "Dashboard Card Visibility" },
    ],
  },
  {
    href: "/admin/sub-admins",
    label: "Sub Admin Management",
    icon: UserCog,
    superAdminOnly: true,
  },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export function Sidebar({ mobileOpen, onMobileClose }: { mobileOpen: boolean; onMobileClose: () => void }) {
  const pathname = usePathname();
  const { isSuperAdmin } = useAdmin();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (label: string) =>
    setExpanded((e) => ({ ...e, [label]: !e[label] }));

  const NavContent = () => (
    <nav className="flex-1 space-y-1 overflow-y-auto p-3">
      {navItems.map((item) => {
        if (item.superAdminOnly && !isSuperAdmin) return null;
        if (item.children) {
          const open = expanded[item.label] ?? item.children.some((c) => pathname === c.href);
          const Icon = item.icon;
          return (
            <div key={item.label}>
              <button
                type="button"
                onClick={() => toggle(item.label)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-violet-800/50"
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                <ChevronDown className={cn("h-4 w-4 transition", open && "rotate-180")} />
              </button>
              {open && (
                <div className="ml-4 mt-1 space-y-1 border-l border-violet-700 pl-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={onMobileClose}
                      className={cn(
                        "block rounded-lg px-3 py-1.5 text-sm",
                        pathname === child.href
                          ? "bg-violet-700 text-white"
                          : "text-sidebar-foreground hover:bg-violet-800/50"
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        }
        const Icon = item.icon!;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href!}
            onClick={onMobileClose}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-sm",
              active
                ? "bg-violet-700 text-white"
                : "text-sidebar-foreground hover:bg-violet-800/50"
            )}
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
      <Link
        href="/"
        className="mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-violet-800/50"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </Link>
    </nav>
  );

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onMobileClose}
        />
      )}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-full w-[260px] flex-col bg-sidebar transition-transform lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between border-b border-violet-800 p-4">
          <Link href="/admin" className="text-lg font-bold text-white">
            MehndiWalaa
          </Link>
          <button type="button" className="text-white lg:hidden" onClick={onMobileClose}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="px-4 py-2 text-xs text-violet-300">Super Admin Panel</p>
        <NavContent />
      </aside>
    </>
  );
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="rounded-lg p-2 hover:bg-gray-100 lg:hidden" onClick={onClick}>
      <Menu className="h-5 w-5" />
    </button>
  );
}
