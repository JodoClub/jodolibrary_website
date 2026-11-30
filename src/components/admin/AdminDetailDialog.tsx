"use client";

import { useEffect, useRef, useState } from "react";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  KeyRound,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  UserCheck,
  X,
} from "lucide-react";
import type { LibraryOwnerRow, StudentRow } from "@/lib/admin-api";

export type DetailDialogTarget =
  | { kind: "library"; data: LibraryOwnerRow }
  | { kind: "student"; data: StudentRow }
  | { kind: "password" }
  | null;

interface AdminDetailDialogProps {
  target: DetailDialogTarget;
  onClose: () => void;
  onToggleLibraryStatus: (library: LibraryOwnerRow) => Promise<void>;
  onToggleUserStatus: (userId: string, currentlyActive: boolean, label: string) => Promise<void>;
  onChangePassword: (currentPassword: string, newPassword: string) => Promise<string>;
}

const formatInr = (value: number | null | undefined) =>
  `Rs ${Math.round(Number(value ?? 0)).toLocaleString("en-IN")}`;

export function AdminDetailDialog({
  target,
  onClose,
  onToggleLibraryStatus,
  onToggleUserStatus,
  onChangePassword,
}: AdminDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [busyAction, setBusyAction] = useState(false);
  const [currPass, setCurrPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [passMsg, setPassMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (target) {
      setPassMsg(null);
      setCurrPass("");
      setNewPass("");
      setConfirmPass("");
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [target]);

  if (!target) {
    return <dialog ref={dialogRef} className="admin-dialog" />;
  }

  async function handleLibraryToggle(lib: LibraryOwnerRow) {
    setBusyAction(true);
    try {
      await onToggleLibraryStatus(lib);
      onClose();
    } finally {
      setBusyAction(false);
    }
  }

  async function handleUserToggle(userId: string, currentlyActive: boolean, label: string) {
    setBusyAction(true);
    try {
      await onToggleUserStatus(userId, currentlyActive, label);
      onClose();
    } finally {
      setBusyAction(false);
    }
  }

  async function handlePasswordSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!currPass || !newPass) {
      setPassMsg({ type: "err", text: "Fill in both current and new password fields." });
      return;
    }
    if (newPass !== confirmPass) {
      setPassMsg({ type: "err", text: "New password and confirmation do not match." });
      return;
    }
    setBusyAction(true);
    setPassMsg(null);
    try {
      const msg = await onChangePassword(currPass, newPass);
      setPassMsg({ type: "ok", text: msg });
      setCurrPass("");
      setNewPass("");
      setConfirmPass("");
    } catch (err) {
      setPassMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to update password.",
      });
    } finally {
      setBusyAction(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="admin-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="admin-dialog"
    >
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 text-brand-700">
              {target.kind === "library" ? (
                <Building2 className="h-5 w-5" aria-hidden="true" />
              ) : target.kind === "student" ? (
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              ) : (
                <KeyRound className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-brand-700 uppercase">
                {target.kind === "library"
                  ? "Library & Owner Inspection"
                  : target.kind === "student"
                    ? "Student Profile & Membership"
                    : "Admin Security Settings"}
              </p>
              <h2 id="admin-dialog-title" className="font-display text-lg font-bold text-ink">
                {target.kind === "library"
                  ? target.data.libraryName
                  : target.kind === "student"
                    ? target.data.fullName
                    : "Update Company Admin Password"}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-line bg-surface-2 p-2 text-ink-soft hover:bg-surface hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {target.kind === "library" && (
          <div className="mt-5 space-y-5 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-surface-2/60 p-3.5">
                <p className="text-xs text-muted">Owner Name</p>
                <p className="mt-1 font-semibold text-ink">{target.data.ownerName}</p>
              </div>
              <div className="rounded-xl border border-line bg-surface-2/60 p-3.5">
                <p className="text-xs text-muted">Seat Occupancy</p>
                <p className="mt-1 font-semibold text-ink tabular">
                  {target.data.occupiedSeats} / {target.data.totalSeats} seats (
                  {target.data.totalSeats > 0
                    ? Math.round((target.data.occupiedSeats / target.data.totalSeats) * 100)
                    : 0}
                  %)
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface-2/60 p-3.5">
                <p className="text-xs text-muted">Total Collected</p>
                <p className="mt-1 font-semibold text-ink tabular">
                  {formatInr(target.data.totalCollected)}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface-2/60 p-3.5">
                <p className="text-xs text-muted">This Month Revenue</p>
                <p className="mt-1 font-semibold text-brand-700 tabular">
                  {formatInr(target.data.thisMonthCollected)}
                </p>
              </div>
            </div>

            <div className="space-y-2 rounded-xl border border-line p-4">
              <div className="flex items-center gap-2 text-ink-soft">
                <MapPin className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>
                  {target.data.address} ({target.data.city})
                </span>
              </div>
              <div className="flex items-center gap-2 text-ink-soft">
                <Phone className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>{target.data.ownerMobile || "No mobile recorded"}</span>
              </div>
              <div className="flex items-center gap-2 text-ink-soft">
                <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>{target.data.ownerEmail || "No email recorded"}</span>
              </div>
              <div className="flex items-center gap-2 text-ink-soft">
                <CreditCard className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>
                  {target.data.upiConfigured
                    ? `UPI Configured (${target.data.upiId})`
                    : "Owner UPI QR not configured yet"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <button
                type="button"
                autoFocus
                onClick={onClose}
                className="rounded-xl border border-line px-4 py-2 text-sm font-semibold text-ink-soft hover:bg-surface-2"
              >
                Close
              </button>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busyAction}
                  onClick={() =>
                    handleUserToggle(
                      target.data.ownerUserId,
                      target.data.ownerActive,
                      target.data.ownerName
                    )
                  }
                  className="rounded-xl border border-line px-4 py-2 text-xs font-semibold text-ink hover:bg-surface-2 disabled:opacity-50"
                >
                  {target.data.ownerActive ? "Suspend Owner Login" : "Activate Owner Login"}
                </button>
                <button
                  type="button"
                  disabled={busyAction}
                  onClick={() => handleLibraryToggle(target.data)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white disabled:opacity-50 ${
                    target.data.isActive
                      ? "bg-danger-600 hover:bg-danger-700"
                      : "bg-brand-700 hover:bg-brand-800"
                  }`}
                >
                  {target.data.isActive ? (
                    <>
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Suspend Library Hub</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Activate Library Hub</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {target.kind === "student" && (
          <div className="mt-5 space-y-5 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-surface-2/60 p-3.5">
                <p className="text-xs text-muted">Student Code</p>
                <p className="mt-1 font-semibold text-ink">{target.data.studentCode}</p>
              </div>
              <div className="rounded-xl border border-line bg-surface-2/60 p-3.5">
                <p className="text-xs text-muted">Exam Target</p>
                <p className="mt-1 font-semibold text-ink">
                  {target.data.examCategory || "General"} ({target.data.gender || "Unspecified"})
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface-2/60 p-3.5">
                <p className="text-xs text-muted">Enrolled Library &amp; Seat</p>
                <p className="mt-1 font-semibold text-ink">
                  {target.data.libraryName
                    ? `${target.data.libraryName} • ${target.data.seatLabel || "Unassigned"}`
                    : "Not Enrolled"}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface-2/60 p-3.5">
                <p className="text-xs text-muted">Membership &amp; Attendance</p>
                <p className="mt-1 font-semibold text-ink tabular">
                  {target.data.membershipStatus} • {target.data.totalAttendanceDays} days
                </p>
              </div>
            </div>

            <div className="space-y-2 rounded-xl border border-line p-4">
              <div className="flex items-center gap-2 text-ink-soft">
                <Phone className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>{target.data.phone || "No mobile number linked"}</span>
              </div>
              <div className="flex items-center gap-2 text-ink-soft">
                <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>{target.data.email || "No email linked"}</span>
              </div>
              <div className="flex items-center gap-2 text-ink-soft">
                <CreditCard className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>
                  Fee Status: <strong>{target.data.paymentStatus}</strong>{" "}
                  {target.data.monthlyFee ? `(${formatInr(target.data.monthlyFee)}/mo)` : ""}
                  {target.data.validTill ? ` • Valid till ${target.data.validTill}` : ""}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <button
                type="button"
                autoFocus
                onClick={onClose}
                className="rounded-xl border border-line px-4 py-2 text-sm font-semibold text-ink-soft hover:bg-surface-2"
              >
                Close
              </button>
              <button
                type="button"
                disabled={busyAction}
                onClick={() =>
                  handleUserToggle(target.data.userId, target.data.isActive, target.data.fullName)
                }
                className={`rounded-xl px-4 py-2 text-xs font-semibold text-white disabled:opacity-50 ${
                  target.data.isActive
                    ? "bg-danger-600 hover:bg-danger-700"
                    : "bg-brand-700 hover:bg-brand-800"
                }`}
              >
                {target.data.isActive ? "Suspend Student Account" : "Activate Student Account"}
              </button>
            </div>
          </div>
        )}

        {target.kind === "password" && (
          <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
            {passMsg && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl border p-3 text-sm ${
                  passMsg.type === "ok"
                    ? "border-success-200 bg-success-50 text-success-700"
                    : "border-danger-200 bg-danger-50 text-danger-700"
                }`}
              >
                {passMsg.text}
              </div>
            )}
            <div>
              <label htmlFor="curr-admin-pass" className="mb-1.5 block text-xs font-semibold text-ink">
                Current Password
              </label>
              <input
                id="curr-admin-pass"
                type="password"
                autoComplete="current-password"
                required
                value={currPass}
                onChange={(e) => setCurrPass(e.target.value)}
                className="w-full rounded-xl border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="new-admin-pass" className="mb-1.5 block text-xs font-semibold text-ink">
                New Password (min 8 chars, upper, lower, number, symbol)
              </label>
              <input
                id="new-admin-pass"
                type="password"
                autoComplete="new-password"
                required
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                className="w-full rounded-xl border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="confirm-admin-pass" className="mb-1.5 block text-xs font-semibold text-ink">
                Confirm New Password
              </label>
              <input
                id="confirm-admin-pass"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                className="w-full rounded-xl border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand-600 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2.5 border-t border-line pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-line px-4 py-2 text-sm font-semibold text-ink-soft hover:bg-surface-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busyAction}
                className="rounded-xl bg-brand-700 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-50"
              >
                {busyAction ? "Updating..." : "Update Password"}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
