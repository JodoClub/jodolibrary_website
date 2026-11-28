"use client";

import { useState } from "react";
import { Building2, CheckCircle2, Clock, GraduationCap, QrCode, Sparkles } from "lucide-react";

type PreviewMode = "owner" | "student";

const DEMO_DESKS = [
  { id: "A-01", status: "occupied", student: "Aarav K.", shift: "Full Day" },
  { id: "A-02", status: "occupied", student: "Priya S.", shift: "Morning" },
  { id: "A-03", status: "available", student: "Open Desk", shift: "All Shifts" },
  { id: "A-04", status: "due", student: "Rohit V.", shift: "Due in 2d" },
  { id: "A-05", status: "occupied", student: "Sneha M.", shift: "Full Day" },
  { id: "A-06", status: "available", student: "Open Desk", shift: "Evening" },
  { id: "B-01", status: "occupied", student: "Vikash R.", shift: "24x7 Slot" },
  { id: "B-02", status: "due", student: "Ananya P.", shift: "Due Today" },
];

export function HeroPreview() {
  const [mode, setMode] = useState<PreviewMode>("owner");
  const [selectedDesk, setSelectedDesk] = useState(DEMO_DESKS[0]);

  return (
    <div className="rounded-[28px] border border-white/15 bg-[#0F172A]/90 p-5 shadow-2xl shadow-black/40 backdrop-blur">
      {/* Mode switcher matching Jodo roles */}
      <div
        role="tablist"
        aria-label="Preview application experience"
        className="grid grid-cols-2 gap-1.5 rounded-2xl bg-white/8 p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "owner"}
          onClick={() => setMode("owner")}
          className={`flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-3 text-xs font-extrabold transition-all sm:text-sm ${
            mode === "owner"
              ? "bg-[#0F4DD2] text-white shadow-md shadow-[#0F4DD2]/30"
              : "text-slate-300 hover:text-white"
          }`}
        >
          <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Owner Console</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "student"}
          onClick={() => setMode("student")}
          className={`flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-3 text-xs font-extrabold transition-all sm:text-sm ${
            mode === "student"
              ? "bg-[#26B891] text-[#090D16] shadow-md shadow-[#26B891]/25"
              : "text-slate-300 hover:text-white"
          }`}
        >
          <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Student App Pass</span>
        </button>
      </div>

      {mode === "owner" ? (
        <div className="mt-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#26B891] uppercase">
                Live Desk Floor Map
              </p>
              <p className="text-base font-extrabold text-white">Saraswati Study Hub · Hall A</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-200">
              <QrCode className="h-3.5 w-3.5 text-[#26B891]" aria-hidden="true" />
              Standee Active
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {DEMO_DESKS.map((desk) => {
              const isSelected = selectedDesk.id === desk.id;
              const tone =
                desk.status === "occupied"
                  ? "border-[#0F4DD2]/60 bg-[#0F4DD2]/20 text-blue-100"
                  : desk.status === "due"
                    ? "border-amber-400/60 bg-amber-500/20 text-amber-100"
                    : "border-[#26B891]/60 bg-[#26B891]/20 text-emerald-100";
              return (
                <button
                  key={desk.id}
                  type="button"
                  onClick={() => setSelectedDesk(desk)}
                  className={`flex min-h-[54px] flex-col items-center justify-center rounded-xl border p-2 text-center transition-transform hover:-translate-y-0.5 ${tone} ${
                    isSelected ? "ring-2 ring-white ring-offset-2 ring-offset-[#0F172A]" : ""
                  }`}
                >
                  <span className="text-xs font-extrabold">{desk.id}</span>
                  <span className="mt-0.5 text-[10px] font-semibold opacity-85">
                    {desk.status === "available"
                      ? "Free"
                      : desk.status === "due"
                        ? "Due"
                        : "Busy"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <div>
              <p className="text-xs font-extrabold text-white">
                Desk {selectedDesk.id} · {selectedDesk.student}
              </p>
              <p className="text-[11px] text-slate-300">Shift: {selectedDesk.shift}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-extrabold text-[#26B891]">₹68,400</p>
              <p className="text-[10px] font-semibold text-slate-400">This month collected</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#26B891]" aria-hidden="true" />
              Available
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0F4DD2]" aria-hidden="true" />
              Occupied
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
              Renewal Due Alert
            </span>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#26B891] uppercase">
                Student Digital Pass
              </p>
              <p className="text-base font-extrabold text-white">Aarav Kumar · UPSC Aspirant</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#26B891]/20 px-2.5 py-1 text-[11px] font-bold text-[#26B891]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Checked In
            </span>
          </div>

          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0F4DD2] to-[#0A3EB2] p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-blue-100">Assigned Study Desk</p>
                <p className="mt-0.5 text-2xl font-black tracking-tight">Desk #B-14</p>
                <p className="mt-1 text-xs text-blue-100">Full-Day AC Zone · Valid till 28 Dec</p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#090D16] shadow-lg">
                <QrCode className="h-10 w-10" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300">
                <Clock className="h-3.5 w-3.5 text-[#26B891]" aria-hidden="true" />
                <span>Today Focus</span>
              </div>
              <p className="mt-1 text-lg font-extrabold text-white">7h 45m</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>Attendance Streak</span>
              </div>
              <p className="mt-1 text-lg font-extrabold text-[#26B891]">24 Days</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
