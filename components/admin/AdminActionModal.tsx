"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AdminActionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  message: string;
  confirmLabel?: string;
  confirmVariant?: "default" | "destructive" | "success";
  showReason?: boolean;
  reasonOptions?: string[];
  reason?: string;
  onReasonChange?: (v: string) => void;
  customNote?: string;
  onCustomNoteChange?: (v: string) => void;
  onConfirm: () => void;
}

export function AdminActionModal({
  open,
  onOpenChange,
  title,
  message,
  confirmLabel = "Confirm",
  confirmVariant = "default",
  showReason,
  reasonOptions,
  reason,
  onReasonChange,
  customNote,
  onCustomNoteChange,
  onConfirm,
}: AdminActionModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{message}</DialogDescription>
        </DialogHeader>
        {showReason && (
          <div className="space-y-3">
            {reasonOptions && (
              <div>
                <Label>Reason</Label>
                <Select value={reason} onValueChange={onReasonChange}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select reason" />
                  </SelectTrigger>
                  <SelectContent>
                    {reasonOptions.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            <div>
              <Label>Custom note (optional)</Label>
              <Textarea
                className="mt-1"
                value={customNote}
                onChange={(e) => onCustomNoteChange?.(e.target.value)}
                placeholder="Additional details..."
              />
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant={confirmVariant} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
