"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubPageHeader } from "@/components/layout/header";
import { PageTransition } from "@/components/page-transition";
import { useAuthStore } from "@/stores/auth-store";
import { toast } from "sonner";

export default function CloseAccountPage() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  const [confirmation, setConfirmation] = useState("");
  const [deleting, setDeleting] = useState(false);

  const confirmed = confirmation === "DELETE";

  async function handleDelete() {
    if (!confirmed) return;
    setDeleting(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      toast.success("Account closed. We're sorry to see you go.");
      router.push("/onboarding");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
      setDeleting(false);
    }
  }

  return (
    <PageTransition>
      <div>
        <SubPageHeader title="Close Account" />

        <div className="px-5 mt-4 space-y-6">
          <div>
            <h2 className="text-[17px] font-bold text-destructive">This action is permanent</h2>
            <p className="text-[14px] text-muted-foreground mt-1">Closing your account cannot be undone</p>
          </div>

          <div className="text-[14px] text-muted-foreground space-y-2">
            <p>This will:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Delete all your personal data</li>
              <li>Cancel all pending transactions</li>
              <li>Deactivate all virtual cards</li>
              <li>Remove your wallet balances</li>
            </ul>
            <p className="font-medium text-foreground pt-1">
              Any remaining balance will be forfeited.
            </p>
          </div>

          <div className="space-y-2">
            <Label className="text-[14px] font-semibold">
              Type DELETE to confirm
            </Label>
            <Input
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value.toUpperCase())}
              placeholder="DELETE"
              className="h-12 rounded-2xl font-mono tracking-widest"
            />
          </div>

          <Button
            onClick={handleDelete}
            disabled={!confirmed || deleting}
            variant="destructive"
            className="h-11 rounded-2xl font-semibold px-6"
          >
            {deleting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            <Trash2 className="w-4 h-4 mr-2" />
            Close My Account
          </Button>
        </div>
      </div>
    </PageTransition>
  );
}
