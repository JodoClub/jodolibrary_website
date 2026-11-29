import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { GooglePlayButton } from "@/components/GooglePlayButton";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface text-ink-soft">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3.5">
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg">
              <img
                src="/images/app-icon.png"
                alt="Jodo Library icon"
                width={40}
                height={40}
                loading="lazy"
                className="h-10 w-10 rounded-xl border border-line bg-surface-2 object-cover"
              />
              <div>
                <p className="font-display text-base font-bold text-ink">Jodo Library</p>
                <p className="text-xs font-medium text-brand-700">Study spaces, made simple.</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-muted">
              Built for Indian self-study libraries, reading rooms, and competitive exam aspirants.
              Manage desks, shifts, attendance QR, and renewals in one calm place.
            </p>
            <p className="text-xs font-medium text-muted">
              Official Website:{" "}
              <a
                href="https://www.jodolibrary.in"
                className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
              >
                www.jodolibrary.in
              </a>
            </p>
            <div className="pt-1">
              <GooglePlayButton />
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-muted uppercase">Platform</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#features" className="text-ink-soft transition-colors hover:text-ink">
                  Library Owner Tools
                </Link>
              </li>
              <li>
                <Link href="/#features" className="text-ink-soft transition-colors hover:text-ink">
                  Student Discovery &amp; QR Pass
                </Link>
              </li>
              <li>
                <Link href="/#comparison" className="text-ink-soft transition-colors hover:text-ink">
                  Compare Features
                </Link>
              </li>
              <li>
                <Link href="/#calculator" className="text-ink-soft transition-colors hover:text-ink">
                  Revenue &amp; Time Calculator
                </Link>
              </li>
              <li>
                <Link href="/#enquiry" className="text-ink-soft transition-colors hover:text-ink">
                  List Your Library
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-muted uppercase">
              Legal &amp; Admin
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-ink-soft transition-colors hover:text-ink"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-ink-soft transition-colors hover:text-ink">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-ink"
                >
                  <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <span>Admin Control Panel</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-muted uppercase">
              Connect &amp; Hubs
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <span>
                  Patna · Delhi NCR · Lucknow · Prayagraj · Kota · Jaipur &amp; Pan-India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <a
                  href="mailto:support@jodolibrary.in"
                  className="text-ink-soft transition-colors hover:text-ink"
                >
                  support@jodolibrary.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-[13px] text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Jodo Library (www.jodolibrary.in). All rights reserved.</p>
          <p className="text-xs text-muted">Made in India for self-study libraries</p>
        </div>
      </div>
    </footer>
  );
}
