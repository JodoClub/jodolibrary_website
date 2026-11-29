"use client";

import { useState } from "react";
import {
  BellRing,
  Building2,
  CheckCircle2,
  Clock,
  GraduationCap,
  QrCode,
  Sparkles,
} from "lucide-react";

type PreviewMode = "owner" | "student";

const DEMO_DESKS = [
  { id: "A1", status: "occupied", student: "Aarav Sharma", shift: "Monthly Full Day" },
  { id: "A2", status: "occupied", student: "Priya Singh", shift: "Morning Shift" },
  { id: "A3", status: "available", student: "Open Desk", shift: "All Shifts" },
  { id: "A4", status: "due", student: "Rohit Verma", shift: "Due in 2 days" },
  { id: "A5", status: "occupied", student: "Sneha Mishra", shift: "Full Day AC" },
  { id: "A6", status: "occupied", student: "Karan Yadav", shift: "24×7 Slot" },
  { id: "A7", status: "available", student: "Open Desk", shift: "Evening Shift" },
  { id: "A8", status: "occupied", student: "Neha Gupta", shift: "Full Day" },
  { id: "B1", status: "occupied", student: "Vikash Roy", shift: "24×7 Slot" },
  { id: "B2", status: "due", student: "Ananya Patel", shift: "Due in 4 days" },
  { id: "B3", status: "occupied", student: "Diya Tiwari", shift: "Morning Shift" },
  { id: "B4", status: "available", student: "Open Desk", shift: "All Shifts" },
  { id: "B5", status: "occupied", student: "Manish Kumar", shift: "Full Day" },
  { id: "B6", status: "occupied", student: "Pooja Jha", shift: "Evening Shift" },
  { id: "B7", status: "available", student: "Open Desk", shift: "Morning Shift" },
  { id: "B8", status: "occupied", student: "Aman Sinha", shift: "Full Day AC" },
];

export function HeroPreview() {
  const [mode, setMode] = useState<PreviewMode>("owner");
  const [selectedDesk, setSelectedDesk] = useState(DEMO_DESKS[0]);

  return (
    <div className="relative">
      {/* Subtle BookMyDesk-style ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-linear-to-br from-brand-200/50 via-transparent to-ai-200/40 blur-2xl"
      />

      <div className="relative rounded-2xl border border-line bg-surface p-4 shadow-sheet sm:p-5">
        {/* Card header & mode switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-display flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-sm font-bold text-white">
              SL
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Saraswati Study Hub</p>
              <p className="text-xs text-muted">Hall A · Boring Road · Today</p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Preview application experience"
            className="inline-grid grid-cols-2 gap-0.5 rounded-lg border border-line bg-surface-2 p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "owner"}
              onClick={() => setMode("owner")}
              className={`inline-flex min-h-8 items-center justify-center gap-1.5 rounded-md px-2.5 text-xs font-semibold transition-all ${
                mode === "owner"
                  ? "bg-surface text-ink shadow-xs"
                  : "text-muted hover:text-ink"
              }`}
            >
              <Building2 className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
              <span>Owner</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "student"}
              onClick={() => setMode("student")}
              className={`inline-flex min-h-8 items-center justify-center gap-1.5 rounded-md px-2.5 text-xs font-semibold transition-all ${
                mode === "student"
                  ? "bg-surface text-ink shadow-xs"
                  : "text-muted hover:text-ink"
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
              <span>Student Pass</span>
            </button>
          </div>
        </div>

        {mode === "owner" ? (
          <div className="mt-4 space-y-3.5">
            {/* 3 KPI tiles */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl bg-surface-2/75 px-3 py-2.5">
                <p className="text-[11px] font-medium text-muted">Seats filled</p>
                <p className="font-display tabular mt-0.5 text-lg font-bold text-ink">
                  12<span className="text-xs font-medium text-muted">/16</span>
                </p>
              </div>
              <div className="rounded-xl bg-surface-2/75 px-3 py-2.5">
                <p className="text-[11px] font-medium text-muted">Renewals</p>
                <p className="font-display tabular mt-0.5 text-lg font-bold text-ink">
                  2 <span className="text-xs font-medium text-warning-700">due</span>
                </p>
              </div>
              <div className="rounded-xl bg-surface-2/75 px-3 py-2.5">
                <p className="text-[11px] font-medium text-muted">Collected</p>
                <p className="font-display tabular mt-0.5 text-lg font-bold text-brand-700">
                  ₹68,400
                </p>
              </div>
            </div>

            {/* Interactive Seat Map */}
            <div className="rounded-xl border border-line bg-surface p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-ink">Live Desk Floor Map</p>
                <span className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-800">
                  <QrCode className="h-3 w-3 text-brand-700" aria-hidden="true" />
                  Standee QR Active
                </span>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                {DEMO_DESKS.map((desk) => {
                  const isSelected = selectedDesk.id === desk.id;
                  const tone =
                    desk.status === "occupied"
                      ? "border-brand-700 bg-brand-700 text-white hover:bg-brand-800"
                      : desk.status === "due"
                        ? "border-warning-300 bg-warning-50 text-warning-800 hover:bg-warning-100"
                        : "border-line-strong bg-surface text-ink hover:bg-surface-2";
                  return (
                    <button
                      key={desk.id}
                      type="button"
                      onClick={() => setSelectedDesk(desk)}
                      aria-label={`Desk ${desk.id}, ${desk.status}, ${desk.student}`}
                      className={`flex min-h-8 items-center justify-center rounded-md border text-[11px] font-semibold transition-colors ${tone} ${
                        isSelected ? "ring-2 ring-brand-500 ring-offset-2 ring-offset-surface" : ""
                      }`}
                    >
                      {desk.id}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] font-medium text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-700" aria-hidden="true" />
                  Occupied
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-line-strong bg-surface"
                    aria-hidden="true"
                  />
                  Available
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-warning-300 bg-warning-200"
                    aria-hidden="true"
                  />
                  Renewal due
                </span>
              </div>
            </div>

            {/* Selected desk + renewals footer list */}
            <div className="divide-y divide-line rounded-xl border border-line bg-surface">
              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                    {selectedDesk.id}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">
                      Desk {selectedDesk.id} · {selectedDesk.student}
                    </p>
                    <p className="text-[11px] text-muted">{selectedDesk.shift}</p>
                  </div>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    selectedDesk.status === "due"
                      ? "border-warning-200 bg-warning-50 text-warning-800"
                      : selectedDesk.status === "available"
                        ? "border-line bg-surface-2 text-ink-soft"
                        : "border-brand-200 bg-brand-50 text-brand-800"
                  }`}
                >
                  {selectedDesk.status === "due"
                    ? "Renewal Due"
                    : selectedDesk.status === "available"
                      ? "Open Seat"
                      : "Active"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs text-ink-soft">
                  <BellRing className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                  <span>Auto push alerts queued for 2 expiring passes</span>
                </div>
                <span className="text-[11px] font-semibold text-brand-700">FCM Ready</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-brand-700 uppercase">
                  Student Digital Pass
                </p>
                <p className="text-sm font-semibold text-ink">Aarav Kumar · UPSC Aspirant</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-success-200 bg-success-50 px-2.5 py-0.5 text-[11px] font-semibold text-success-700">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Checked In
              </span>
            </div>

            <div className="rounded-xl border border-brand-200 bg-brand-50/70 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-brand-800">Assigned Study Desk</p>
                  <p className="font-display tabular mt-0.5 text-2xl font-bold text-ink">
                    Desk #B-14
                  </p>
                  <p className="mt-1 text-xs text-ink-soft">
                    Full-Day AC Zone · Valid till 28 Dec
                  </p>
                </div>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-brand-200 bg-surface text-brand-700 shadow-xs">
                  <QrCode className="h-8 w-8" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-line bg-surface-2/60 p-3">
                <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
                  <Clock className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                  <span>Today Focus</span>
                </div>
                <p className="font-display tabular mt-1 text-lg font-bold text-ink">7h 45m</p>
              </div>
              <div className="rounded-xl border border-line bg-surface-2/60 p-3">
                <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
                  <Sparkles className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                  <span>Attendance Streak</span>
                </div>
                <p className="font-display tabular mt-1 text-lg font-bold text-brand-700">
                  24 Days
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Subtle floating highlight pill matching BookMyDesk aesthetic */}
      <div className="mt-3 flex justify-end">
        <p className="text-xs text-muted">Interactive preview with sample data</p>
      </div>
    </div>
  );
}
