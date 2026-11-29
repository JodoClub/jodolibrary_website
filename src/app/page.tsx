import Link from "next/link";
import {
  ArrowRight,
  Check,
  MapPin,
  Minus,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GooglePlayButton } from "@/components/GooglePlayButton";
import { ScrollShowcase3D } from "@/components/ScrollShowcase3D";
import { FeaturesShowcase } from "@/components/FeaturesShowcase";
import { RoiCalculator } from "@/components/RoiCalculator";
import { EnquiryForm } from "@/components/EnquiryForm";

const STUDY_CITIES = [
  "Patna",
  "Delhi NCR",
  "Lucknow",
  "Prayagraj",
  "Varanasi",
  "Jaipur",
  "Kota",
  "Indore",
  "Gaya",
  "Muzaffarpur",
  "Bhopal",
  "Kanpur",
];

const COMPARISON_ROWS = [
  {
    feature: "Setup Time (Desks & Standee QR)",
    register: "Days of manual numbering",
    others: "30–60 min CSV / manual setup",
    jodo: "Under 2 minutes (Auto-generated)",
  },
  {
    feature: "Dedicated Student App + Owner App",
    register: "No",
    others: "Mostly web-only or single app",
    jodo: "Yes (Live Student Pass + Owner Console)",
  },
  {
    feature: "Attendance Without Biometric Hardware",
    register: "Paper register",
    others: "Paid add-on or hardware dependent",
    jodo: "Included free (Entrance Standee QR)",
  },
  {
    feature: "Automated Renewal & Expiry Alerts",
    register: "Manual phone calls",
    others: "Extra WhatsApp API fees",
    jodo: "Built-in FCM Push & Expiry Reminders",
  },
  {
    feature: "Online Library Discovery & Map",
    register: "Word of mouth only",
    others: "Limited directory",
    jodo: "Full photo, amenity & rate-card showcase",
  },
];

const HERO_CHECKLIST = [
  "Rupees (₹), +91 & IST dates",
  "Multi-shift & AC/Non-AC plans",
  "Works on phone, tablet or laptop",
  "Owner Console & Student App",
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Hero Section in BookMyDesk light teal/canvas aesthetic */}
        <section className="relative overflow-hidden border-b border-line bg-linear-to-b from-brand-50/70 via-canvas to-canvas">
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
          />

          <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-20 lg:pb-24">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-surface px-3 py-1 text-xs font-medium text-brand-800 shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                  <span>India&apos;s Modern Self-Study Library &amp; Abhyasika OS</span>
                </div>

                <div>
                  <h1 className="font-display hero-title font-extrabold text-ink">Jodo Library</h1>
                  <p className="mt-1.5 text-base font-semibold text-brand-700 sm:text-lg">
                    Smart library desk management &amp; student discovery
                  </p>
                </div>

                <p className="font-display text-[26px] leading-tight font-bold text-ink sm:text-[34px]">
                  Study spaces, <span className="text-brand-700">made simple.</span>
                </p>

                <p className="max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                  Discover the right desk or automate your entire reading room—visual floor maps,
                  multi-shift fee tracking, digital standee QR attendance, and instant renewal
                  alerts in one calm place.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/#enquiry"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-700 px-6 text-base font-semibold text-white shadow-xs transition-colors hover:bg-brand-800 active:bg-brand-900"
                  >
                    <span>List Your Library</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <GooglePlayButton />
                  <Link
                    href="/#features"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-5 text-base font-semibold text-ink shadow-xs transition-colors hover:bg-surface-2"
                  >
                    <span>See features</span>
                  </Link>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-muted">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                  <span>Go live in under 2 minutes. Zero biometric hardware required.</span>
                </div>

                <ul className="grid gap-2.5 pt-1 sm:grid-cols-2">
                  {HERO_CHECKLIST.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-ink-soft">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-3 gap-4 border-t border-line pt-5">
                  <div>
                    <p className="font-display tabular text-xl font-bold text-ink sm:text-2xl">
                      100+
                    </p>
                    <p className="text-xs font-medium text-muted">Active Libraries</p>
                  </div>
                  <div>
                    <p className="font-display tabular text-xl font-bold text-brand-700 sm:text-2xl">
                      4.9 ★
                    </p>
                    <p className="text-xs font-medium text-muted">Avg. Rating</p>
                  </div>
                  <div>
                    <p className="font-display tabular text-xl font-bold text-ink sm:text-2xl">
                      24×7
                    </p>
                    <p className="text-xs font-medium text-muted">Partner Support</p>
                  </div>
                </div>
              </div>

              <div>
                <ScrollShowcase3D />
              </div>
            </div>
          </div>
        </section>

        {/* Dual Audience Features */}
        <FeaturesShowcase />

        {/* How It Works in 3 Steps */}
        <section id="how-it-works" className="border-b border-line bg-canvas py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
                How It Works
              </p>
              <h2 className="font-display mt-2 text-[28px] leading-tight font-bold text-ink sm:text-4xl">
                From paper register to smart library in 3 steps
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Set up your study desks, print your entrance QR standee, and automate monthly fee
                renewals without technical setup.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {[
                {
                  step: "1",
                  icon: Smartphone,
                  title: "One-Tap Google Onboarding",
                  desc: "Sign up via Google, enter your library name, city, and total seat capacity. Jodo Library auto-creates your desks and entrance QR standee.",
                },
                {
                  step: "2",
                  icon: QrCode,
                  title: "Print Standee & Admit Students",
                  desc: "Add students by mobile number or accept online discovery requests. Assign shifts, generate digital fee receipts, and share seat pass.",
                },
                {
                  step: "3",
                  icon: ShieldCheck,
                  title: "Automated Attendance & Renewals",
                  desc: "Students scan at entry/exit. You track real-time occupancy, monthly collections, and automated expiry reminders—zero guesswork.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="scroll-reveal-card rounded-2xl border border-line bg-surface p-6 shadow-card"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                        {item.step}
                      </span>
                      <Icon className="h-5 w-5 text-brand-600" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Comparison Table vs Competitors */}
        <section id="comparison" className="border-b border-line bg-surface py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
                Comparison
              </p>
              <h2 className="font-display mt-2 text-[28px] leading-tight font-bold text-ink sm:text-4xl">
                Why libraries switch to Jodo Library
              </h2>
              <p className="mt-3 text-base text-ink-soft">
                Designed from the ground up for Indian reading rooms—combining owner operations and
                student discovery together.
              </p>
            </div>

            <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-surface shadow-card">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Feature comparison between Paper Registers, Legacy Library Software, and Jodo
                  Library
                </caption>
                <thead>
                  <tr className="border-b border-line bg-surface-2/70">
                    <th scope="col" className="px-6 py-4 font-semibold text-ink">
                      Capability
                    </th>
                    <th scope="col" className="px-6 py-4 font-medium text-muted">
                      Paper Register / Excel
                    </th>
                    <th scope="col" className="px-6 py-4 font-medium text-muted">
                      Traditional Tools
                    </th>
                    <th scope="col" className="bg-brand-50 px-6 py-4 font-bold text-brand-800">
                      Jodo Library
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <th scope="row" className="px-6 py-4 font-semibold text-ink">
                        {row.feature}
                      </th>
                      <td className="px-6 py-4 text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <Minus className="h-4 w-4 shrink-0 text-faint" aria-hidden="true" />
                          <span>{row.register}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 text-ink-soft">{row.others}</td>
                      <td className="bg-brand-50/50 px-6 py-4 font-semibold text-ink">
                        <span className="inline-flex items-center gap-2">
                          <Check className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                          <span>{row.jodo}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ROI Calculator */}
        <RoiCalculator />

        {/* Active Study Hubs / Cities */}
        <section id="cities" className="border-b border-line bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-2xl border border-line bg-canvas/70 p-8 text-center shadow-card sm:p-10">
              <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
                Pan-India Presence
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-ink sm:text-3xl">
                Powering aspirant study hubs across India
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
                From UPSC &amp; BPSC hubs in Patna and Delhi NCR to JEE/NEET corridors in Kota and
                Jaipur—onboard your city&apos;s reading room today.
              </p>
              <ul className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                {STUDY_CITIES.map((city) => (
                  <li
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-xs"
                  >
                    <MapPin className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                    <span>{city}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Enquiry & Contact Section */}
        <section id="enquiry" className="border-b border-line bg-canvas py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
                  Partner Onboarding &amp; Support
                </p>
                <h2 className="font-display text-[28px] leading-tight font-bold text-ink sm:text-4xl">
                  Ready to list your library or need help?
                </h2>
                <p className="text-base leading-relaxed text-ink-soft">
                  Whether you run an existing study library, are launching a new reading room, or
                  are a student needing account assistance—submit your enquiry and our team will
                  connect directly.
                </p>

                <ul className="space-y-3 pt-2 text-sm font-medium text-ink-soft">
                  <li className="flex items-center gap-2.5">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>Instant digital desk setup &amp; standee QR generation</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>Dedicated account recovery &amp; onboarding assistance</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>No biometric hardware cost required to start</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </section>

        {/* Closing CTA Banner matching BookMyDesk */}
        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="closing-banner-glow rounded-3xl px-6 py-12 text-center shadow-sheet sm:px-12 sm:py-16">
              <h2 className="font-display text-[28px] leading-tight font-bold text-white sm:text-4xl">
                Ready to retire the paper register?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-brand-100">
                Set up your study library in a couple of minutes—visual seat maps, digital standee
                QR attendance, and automated fee reminders.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/#enquiry"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-brand-800 shadow-xs transition-colors hover:bg-brand-50"
                >
                  <span>List Your Library</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <GooglePlayButton variant="light" />
                <Link
                  href="/#features"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg px-6 text-sm font-semibold text-brand-50 ring-1 ring-white/25 transition-colors hover:bg-white/10"
                >
                  Explore Features
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
