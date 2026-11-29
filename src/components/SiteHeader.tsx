"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShieldCheck, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#comparison", label: "Compare" },
  { href: "/#calculator", label: "Calculator" },
  { href: "/#enquiry", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-surface/90 backdrop-blur supports-[backdrop-filter]:bg-surface/75">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 focus-visible:outline-offset-4"
        >
          <img
            src="/images/logo-transparent.png"
            alt="Jodo Library home"
            width={140}
            height={38}
            fetchPriority="high"
            className="h-8 w-auto object-contain sm:h-9"
          />
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex min-h-9 items-center rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      isCurrent
                        ? "border border-brand-200 bg-brand-50 text-brand-800"
                        : "text-ink-soft hover:bg-surface-2 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/admin"
                aria-current={pathname === "/admin" ? "page" : undefined}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  pathname === "/admin"
                    ? "border border-brand-200 bg-brand-50 text-brand-800"
                    : "text-ink-soft hover:bg-surface-2 hover:text-ink"
                }`}
              >
                <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" />
                <span>Admin</span>
              </Link>
            </li>
          </ul>

          <div className="hidden items-center sm:flex">
            <Link
              href="/#enquiry"
              className="inline-flex min-h-9 items-center justify-center rounded-lg bg-brand-700 px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-xs whitespace-nowrap transition-colors hover:bg-brand-800 active:bg-brand-900"
            >
              List Your Library
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-line bg-surface text-ink hover:bg-surface-2 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <div
          id="mobile-primary-nav"
          className="border-t border-line bg-surface px-4 py-4 shadow-pop lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium text-ink-soft hover:bg-brand-50 hover:text-brand-800"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/admin"
                aria-current={pathname === "/admin" ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center gap-2 rounded-lg px-3.5 text-sm font-medium text-ink-soft hover:bg-brand-50 hover:text-brand-800"
              >
                <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" />
                <span>Admin Portal</span>
              </Link>
            </li>
            <li className="pt-2">
              <Link
                href="/#enquiry"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 w-full items-center justify-center rounded-lg bg-brand-700 px-4 text-sm font-semibold text-white shadow-xs hover:bg-brand-800"
              >
                List Your Library
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
