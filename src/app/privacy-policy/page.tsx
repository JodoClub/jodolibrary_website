import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Jodo Library (www.jodolibrary.in) collects, secures, and uses student and library owner data.",
};

const POLICY_SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "We collect your Google account identity (email & Firebase UID) when signing up, your mobile number and encrypted password credential for mobile login, full name, target examination category, emergency contact, library business details (for partners), and automated check-in/check-out attendance timestamp logs.",
  },
  {
    title: "2. How We Use Your Data",
    body: "Your data is solely used to authenticate your account, allocate study desks, generate digital attendance QR passes, manage membership fee records, and deliver push notifications (via Firebase Cloud Messaging) for check-ins, dues, and renewal reminders.",
  },
  {
    title: "3. Data Protection & Security",
    body: "All communication between your app, browser, and the Jodo Library backend is encrypted in transit over HTTPS/TLS. Passwords are stored exclusively as salted BCrypt cryptographic hashes. We never sell, lease, or monetize your personal or contact information to third parties.",
  },
  {
    title: "4. Strict Multi-Tenant Access Control",
    body: "Library owners can only access records of students actively enrolled in their registered hub. Student personal details and attendance logs are strictly isolated across libraries to prevent unauthorized cross-tenant access.",
  },
  {
    title: "5. Your Rights & Account Updates",
    body: "You can review and update your profile details, or reset your login password, anytime from the Profile & Settings section inside the Jodo Library app. For account deletion or privacy support requests, reach out via our Enquiry form or email support@jodolibrary.in.",
  },
];

export default function PrivacyPolicyPage() {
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
              <Shield className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Privacy Policy
              </h1>
              <p className="text-xs font-medium text-muted">
                Effective for Jodo Library App &amp; www.jodolibrary.in
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-ink-soft sm:text-base">
            At Jodo Library, safeguarding your privacy and personal data is our foundational
            commitment. This policy explains what information we collect and how we protect it.
          </p>

          <div className="mt-8 space-y-4">
            {POLICY_SECTIONS.map((sec) => (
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
