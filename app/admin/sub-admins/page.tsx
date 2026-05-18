"use client";

import { useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { RoleGuard } from "@/components/admin/RoleGuard";
import { DataTable, Column } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDataStore } from "@/lib/data-store";
import type { SubAdmin } from "@/lib/types";

export default function SubAdminsPage() {
  const { subAdmins, setSubAdmins } = useDataStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });

  const columns: Column<SubAdmin>[] = [
    { key: "name", header: "Name", render: (r) => r.name },
    { key: "email", header: "Email", render: (r) => r.email },
    { key: "phone", header: "Phone", render: (r) => r.phone },
    { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status === "active" ? "active" : "inactive"} /> },
    { key: "created", header: "Created", render: (r) => r.createdDate },
    { key: "login", header: "Last Login", render: (r) => new Date(r.lastLogin).toLocaleDateString() },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex gap-1">
          <Button size="sm" variant="outline">Edit</Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              setSubAdmins((prev) =>
                prev.map((s) =>
                  s.id === r.id
                    ? { ...s, status: s.status === "active" ? "inactive" : "active" }
                    : s
                )
              )
            }
          >
            {r.status === "active" ? "Deactivate" : "Activate"}
          </Button>
          <Button size="sm" variant="ghost">Reset Password</Button>
        </div>
      ),
    },
  ];

  const createSubAdmin = () => {
    setSubAdmins((prev) => [
      ...prev,
      {
        id: `sa-${Date.now()}`,
        name: form.name,
        email: form.email,
        phone: form.phone,
        status: "active",
        createdDate: new Date().toISOString().split("T")[0],
        lastLogin: new Date().toISOString(),
      },
    ]);
    setOpen(false);
    setForm({ name: "", email: "", phone: "", password: "" });
  };

  return (
    <RoleGuard fallback={<p className="text-gray-500">Sub Admin management requires Super Admin access.</p>}>
      <PageHeader title="Sub Admin Management" action={<Button onClick={() => setOpen(true)}>Add Sub Admin</Button>} />
      <DataTable data={subAdmins} columns={columns} />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Sub Admin</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Name</Label><Input className="mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Email</Label><Input className="mt-1" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div><Label>Phone</Label><Input className="mt-1" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div><Label>Temporary password</Label><Input type="password" className="mt-1" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
            <p className="text-xs text-gray-500">Permissions are auto-set to Sub Admin level (non-editable).</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={createSubAdmin}>Create Account</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </RoleGuard>
  );
}
