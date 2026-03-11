"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SubPageHeader } from "@/components/layout/header";
import { PageTransition } from "@/components/page-transition";
import { useAuthStore } from "@/stores/auth-store";
import { CURRENCIES, CurrencyCode } from "@/lib/currency";
import { toast } from "sonner";

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [primaryCurrency, setPrimaryCurrency] = useState<string>("USD");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName);
      setLastName(user.lastName);
      setPrimaryCurrency(user.primaryCurrency);
    }
  }, [user]);

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, primaryCurrency }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setUser(data.user);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update");
    } finally {
      setSaving(false);
    }
  }

  return (
    <PageTransition>
      <div>
        <SubPageHeader title="Profile" />

        <div className="px-5 mt-4 space-y-6">
          <div>
            <h2 className="text-[17px] font-bold">Profile Information</h2>
            <p className="text-[14px] text-muted-foreground mt-1">Update your name and email address</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[14px] font-semibold">First Name</Label>
              <Input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-12 rounded-2xl"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[14px] font-semibold">Last Name</Label>
              <Input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-12 rounded-2xl"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[14px] font-semibold">Email</Label>
              <Input
                value={user?.email || ""}
                disabled
                className="h-12 rounded-2xl opacity-60"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[14px] font-semibold">Default Currency</Label>
              <Select value={primaryCurrency} onValueChange={setPrimaryCurrency}>
                <SelectTrigger className="h-12 rounded-2xl w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => {
                    const c = CURRENCIES[code];
                    return (
                      <SelectItem key={code} value={code}>
                        {c.flag} {code} — {c.name}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleSave}
              disabled={saving}
              className="h-11 rounded-2xl font-semibold px-6"
            >
              {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
