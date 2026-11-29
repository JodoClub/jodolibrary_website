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
    <section id="features" className="border-b border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
            Built for Both Sides of the Desk
          </p>
          <h2 className="font-display mt-2 text-[28px] leading-tight font-bold text-ink sm:text-4xl">
            Everything your reading room needs
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">
            Built around how self-study libraries work — seats, shifts, standee QR check-ins, and
            student discovery in one calm platform.
          </p>

          <div
            role="tablist"
            aria-label="Select audience features"
            className="mt-7 inline-grid grid-cols-2 gap-1 rounded-xl border border-line bg-surface-2 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "owner"}
              onClick={() => setTab("owner")}
              className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-all ${
                tab === "owner"
                  ? "bg-surface text-ink shadow-xs"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              <Building2 className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <span>For Library Owners</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "student"}
              onClick={() => setTab("student")}
              className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-all ${
                tab === "student"
                  ? "bg-surface text-ink shadow-xs"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              <GraduationCap className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <span>For Students</span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            const accent =
              tab === "owner"
                ? "bg-brand-50 text-brand-700 ring-1 ring-brand-100"
                : "bg-success-50 text-success-700 ring-1 ring-success-100";
            return (
              <article
                key={item.title}
                className="scroll-reveal-card rounded-2xl border border-line bg-surface p-5 shadow-card transition-shadow hover:shadow-pop sm:p-6"
              >
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
