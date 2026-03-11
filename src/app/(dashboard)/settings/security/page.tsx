"use client";

import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubPageHeader } from "@/components/layout/header";
import { PageTransition } from "@/components/page-transition";
import { toast } from "sonner";

export default function SecurityPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);

  const [pin, setPin] = useState(["", "", "", ""]);
  const [confirmPin, setConfirmPin] = useState(["", "", "", ""]);
  const [pinStep, setPinStep] = useState<"set" | "confirm" | "done">("set");
  const [pinSaving, setPinSaving] = useState(false);

  async function handlePasswordChange() {
    if (newPassword !== confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    setPasswordSaving(true);
    try {
      const res = await fetch("/api/user/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success("Password changed successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to change password");
    } finally {
      setPasswordSaving(false);
    }
  }

  function handlePinInput(index: number, value: string, isConfirm: boolean) {
    if (value.length > 1) return;
    if (value && !/^\d$/.test(value)) return;
    const setter = isConfirm ? setConfirmPin : setPin;
    const current = isConfirm ? [...confirmPin] : [...pin];
    current[index] = value;
    setter(current);
    if (value && index < 3) {
      document.getElementById(`${isConfirm ? "confirm-" : ""}pin-${index + 1}`)?.focus();
    }
  }

  function handlePinKeyDown(index: number, e: React.KeyboardEvent, isConfirm: boolean) {
    if (e.key === "Backspace") {
      const current = isConfirm ? confirmPin : pin;
      if (!current[index] && index > 0) {
        document.getElementById(`${isConfirm ? "confirm-" : ""}pin-${index - 1}`)?.focus();
      }
    }
  }

  function handleSetPin() {
    if (pin.some((d) => !d)) return;
    setPinStep("confirm");
  }

  function handleConfirmPin() {
    setPinSaving(true);
    if (pin.join("") !== confirmPin.join("")) {
      toast.error("PINs don't match");
      setConfirmPin(["", "", "", ""]);
      setPinSaving(false);
      return;
    }
    setTimeout(() => {
      setPinSaving(false);
      setPinStep("done");
      toast.success("PIN set successfully");
    }, 800);
  }

  return (
    <PageTransition>
      <div>
        <SubPageHeader title="Security" />

        <div className="px-5 mt-4 space-y-8">
          {/* Password */}
          <div className="space-y-4">
            <div>
              <h2 className="text-[17px] font-bold">Change Password</h2>
              <p className="text-[14px] text-muted-foreground mt-1">Update your account password</p>
            </div>

            <div className="space-y-2">
              <Label className="text-[14px] font-semibold">Current Password</Label>
              <div className="relative">
                <Input
                  type={showCurrentPw ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="h-12 rounded-2xl pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPw(!showCurrentPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[14px] font-semibold">New Password</Label>
              <div className="relative">
                <Input
                  type={showNewPw ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  className="h-12 rounded-2xl pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPw(!showNewPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[14px] font-semibold">Confirm Password</Label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-12 rounded-2xl"
              />
              {confirmPassword && newPassword !== confirmPassword && (
                <p className="text-xs text-destructive">Passwords don&apos;t match</p>
              )}
            </div>

            <Button
              onClick={handlePasswordChange}
              disabled={passwordSaving || !currentPassword || !newPassword || newPassword !== confirmPassword}
              className="h-11 rounded-2xl font-semibold px-6"
            >
              {passwordSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Change Password
            </Button>
          </div>

          {/* PIN */}
          <div className="space-y-4">
            <div>
              <h2 className="text-[17px] font-bold">Transaction PIN</h2>
              <p className="text-[14px] text-muted-foreground mt-1">4-digit PIN for confirming payments</p>
            </div>

            {pinStep === "done" ? (
              <div className="space-y-2">
                <p className="text-[14px] text-muted-foreground">Your PIN is set.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setPin(["", "", "", ""]);
                    setConfirmPin(["", "", "", ""]);
                    setPinStep("set");
                  }}
                  className="h-11 rounded-2xl font-semibold px-6"
                >
                  Change PIN
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-[14px] text-muted-foreground">
                  {pinStep === "set" ? "Enter a 4-digit PIN" : "Re-enter your PIN to confirm"}
                </p>
                <div className="flex gap-3">
                  {(pinStep === "set" ? pin : confirmPin).map((digit, i) => (
                    <Input
                      key={i}
                      id={`${pinStep === "confirm" ? "confirm-" : ""}pin-${i}`}
                      type="password"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handlePinInput(i, e.target.value, pinStep === "confirm")}
                      onKeyDown={(e) => handlePinKeyDown(i, e, pinStep === "confirm")}
                      className="w-14 h-14 rounded-2xl text-center text-xl font-bold"
                    />
                  ))}
                </div>
                <Button
                  onClick={pinStep === "set" ? handleSetPin : handleConfirmPin}
                  disabled={pinSaving || (pinStep === "set" ? pin.some((d) => !d) : confirmPin.some((d) => !d))}
                  className="h-11 rounded-2xl font-semibold px-6"
                >
                  {pinSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  {pinStep === "set" ? "Continue" : "Set PIN"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
