import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of Service for students and library owners using Jodo Library (www.jodolibrary.in).",
};

const TERMS_SECTIONS = [
  {
    title: "1. Library Membership & Seat Allocation",
    body: "Seats and study spaces are allocated based on active subscription plans approved by the respective library administration. Allotment is strictly personal and non-transferable without written consent from the library owner.",
  },
  {
    title: "2. Digital Attendance QR",
    body: "Members must scan the library's official digital attendance QR standee at entry and exit. Any fraudulent attendance punching or credential sharing may lead to immediate suspension of library access.",
  },
  {
    title: "3. Code of Conduct & Study Decorum",
    body: "Partner libraries are quiet self-study zones. Members must maintain strict silence, keep mobile phones on silent mode, avoid loud voice calls inside reading halls, and respect the study environment of fellow aspirants.",
  },
  {
    title: "4. Fees, Validity & Renewals",
    body: "Subscription fees must be settled on or prior to the due date. Expired memberships automatically release the reserved study desk for waitlisted students unless renewed with the library owner.",
  },
  {
    title: "5. Property & Safety",
    body: "Members are responsible for their personal belongings (laptops, books, bags, chargers). Neither Jodo Library nor individual library administration is liable for unattended personal items.",
  },
  {
    title: "6. Partner Library Responsibilities",
    body: "Library owners using Jodo Library agree to list accurate desk capacity, timings, amenities, and fee rate cards, and to handle student membership fees and refunds transparently in compliance with applicable law.",
  },
];

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-brand-700 hover:text-brand-800 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <article className="mt-4 rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-10">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Terms &amp; Conditions
              </h1>
              <p className="text-xs font-medium text-muted">
                Effective for Jodo Library App &amp; www.jodolibrary.in
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-ink-soft sm:text-base">
            Welcome to Jodo Library. By creating an account, accessing our mobile apps, or using{" "}
            <span className="font-semibold text-ink">www.jodolibrary.in</span>, you agree to comply
            with and be bound by the following terms of service:
          </p>

          <div className="mt-8 space-y-4">
            {TERMS_SECTIONS.map((sec) => (
              <section key={sec.title} className="rounded-xl border border-line bg-canvas p-5">
                <h2 className="text-base font-semibold text-ink">{sec.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
