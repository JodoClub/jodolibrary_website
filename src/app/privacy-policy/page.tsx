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
      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl px-2 text-sm font-bold text-[#0F4DD2] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <article className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ECF9F5] text-[#1E9C7A]">
              <Shield className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                Privacy Policy
              </h1>
              <p className="text-xs font-semibold text-slate-500">
                Effective for Jodo Library App &amp; www.jodolibrary.in
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-slate-600 sm:text-base">
            At Jodo Library, safeguarding your privacy and personal data is our foundational
            commitment. This policy explains what information we collect and how we protect it.
          </p>

          <div className="mt-8 space-y-6">
            {POLICY_SECTIONS.map((sec) => (
              <section key={sec.title} className="rounded-2xl bg-[#F8FAFC] p-5">
                <h2 className="text-base font-extrabold text-slate-900">{sec.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
