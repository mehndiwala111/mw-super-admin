"use client";

import { useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";

const ctaOptions = ["Bridal", "Party", "Karva Chauth", "Other"];

export default function PopupConfigPage() {
  const [enabled, setEnabled] = useState(true);
  const [ctas, setCtas] = useState<string[]>(["Bridal", "Party"]);

  return (
    <div>
      <PageHeader title="First-Visit Popup Config" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <Label>Enable popup</Label>
              <Switch checked={enabled} onCheckedChange={setEnabled} />
            </div>
            <div>
              <Label>Cookie expiry (days)</Label>
              <Input type="number" className="mt-1" defaultValue={30} />
            </div>
            <div>
              <Label>Popup headline</Label>
              <Input className="mt-1" defaultValue="Find your perfect mehndi artist" />
            </div>
            <div>
              <Label>YouTube highlight URL</Label>
              <Input className="mt-1" placeholder="https://youtube.com/..." />
            </div>
            <div>
              <Label className="mb-2 block">CTA options</Label>
              {ctaOptions.map((c) => (
                <label key={c} className="mb-2 flex items-center gap-2">
                  <Checkbox
                    checked={ctas.includes(c)}
                    onCheckedChange={(checked) =>
                      setCtas((prev) =>
                        checked ? [...prev, c] : prev.filter((x) => x !== c)
                      )
                    }
                  />
                  {c}
                </label>
              ))}
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <Label className="mb-2 block">Live Preview</Label>
            <div className="rounded-xl border-2 border-dashed border-violet-200 bg-white p-6 text-center shadow-inner">
              <p className="text-lg font-bold text-primary">Find your perfect mehndi artist</p>
              <div className="mx-auto my-4 h-32 w-full rounded-lg bg-violet-50" />
              <div className="flex flex-wrap justify-center gap-2">
                {ctas.map((c) => (
                  <span key={c} className="rounded-full bg-primary px-3 py-1 text-xs text-white">{c}</span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
