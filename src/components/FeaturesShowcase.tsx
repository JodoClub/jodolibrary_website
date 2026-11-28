"use client";

import { useState } from "react";
import {
  BellRing,
  Building2,
  CalendarCheck2,
  Compass,
  FileSpreadsheet,
  GraduationCap,
  LayoutGrid,
  QrCode,
  ReceiptIndianRupee,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const OWNER_FEATURES = [
  {
    icon: LayoutGrid,
    title: "Visual Desk & Floor Map",
    desc: "Auto-generate numbered study desks, spot vacant vs occupied seats at a glance, and allocate or swap seats in one tap.",
  },
  {
    icon: CalendarCheck2,
    title: "Multi-Shift & Plan Flexibility",
    desc: "Manage Morning, Afternoon, Evening, Full-Day, or 24×7 memberships with custom rate cards and AC/Non-AC pricing.",
  },
  {
    icon: QrCode,
    title: "Zero-Hardware QR Attendance",
    desc: "Every library gets an instant printable entrance standee QR. Students scan via phone to log entry/exit timestamps automatically.",
  },
  {
    icon: ReceiptIndianRupee,
    title: "Instant Fee Ledger & Dues",
    desc: "Record Cash/UPI payments, generate digital receipts, track partial dues, and view monthly collection totals in real time.",
  },
  {
    icon: BellRing,
    title: "Automated Push & Expiry Alerts",
    desc: "Automatic 3-day before, 1-day before, and overdue reminders via Firebase Cloud Messaging so renewals never slip.",
  },
  {
    icon: Users,
    title: "1-Tap Admissions & Requests",
    desc: "Search aspiring students by mobile number or receive online joining enquiries directly inside your Partner console.",
  },
];

const STUDENT_FEATURES = [
  {
    icon: Compass,
    title: "Discover Quiet Hubs Nearby",
    desc: "Browse verified self-study libraries in your city with photos, timings, monthly fee rate cards, WiFi/AC amenities, and map view.",
  },
  {
    icon: QrCode,
    title: "Digital Pass & 1-Tap Check-In",
    desc: "No fingerprint queues—scan the library entrance standee QR with your phone to mark instant check-in and check-out.",
  },
  {
    icon: Sparkles,
    title: "Study Streak & Hours Log",
    desc: "Track daily and monthly study hours, attendance calendar consistency, and active desk membership right from your home screen.",
  },
  {
    icon: ReceiptIndianRupee,
    title: "Transparent Receipts & Alerts",
    desc: "View every fee payment, invoice download, and upcoming renewal reminder alert so you never lose your favorite desk.",
  },
  {
    icon: ShieldCheck,
    title: "Google + Strong Password Auth",
    desc: "Fast, secure one-tap Google Sign-Up backed by strong password login and encrypted session protection.",
  },
  {
    icon: FileSpreadsheet,
    title: "Online Seat Booking Requests",
    desc: "Compare libraries side-by-side and send joining requests for your preferred shift directly from the app.",
  },
];

export function FeaturesShowcase() {
  const [tab, setTab] = useState<"owner" | "student">("owner");
  const items = tab === "owner" ? OWNER_FEATURES : STUDENT_FEATURES;

  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0F4DD2]/20 bg-[#EEF3FF] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#0F4DD2] uppercase">
          Built for Both Sides of the Desk
        </span>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          Everything you need to run — or study in — a modern library
        </h2>
        <p className="mt-3 text-base text-slate-600">
          Unlike clunky register apps, Jodo Library connects library owners and aspirants seamlessly
          with dedicated workflows.
        </p>

        <div
          role="tablist"
          aria-label="Select audience features"
          className="mt-7 inline-grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "owner"}
            onClick={() => setTab("owner")}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 text-sm font-extrabold transition-all ${
              tab === "owner"
                ? "bg-[#0F4DD2] text-white shadow-sm shadow-[#0F4DD2]/25"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Building2 className="h-4 w-4" aria-hidden="true" />
            <span>For Library Owners</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "student"}
            onClick={() => setTab("student")}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 text-sm font-extrabold transition-all ${
              tab === "student"
                ? "bg-[#26B891] text-white shadow-sm shadow-[#26B891]/25"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>For Students</span>
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;
          const accent =
            tab === "owner"
              ? "bg-[#EEF3FF] text-[#0F4DD2]"
              : "bg-[#ECF9F5] text-[#1E9C7A]";
          return (
            <article
              key={item.title}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0F4DD2]/30 hover:shadow-lg"
            >
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${accent}`}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
