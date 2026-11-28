import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.jodolibrary.in"),
  title: {
    default: "Jodo Library — Smart Self-Study Library & Desk Management Platform",
    template: "%s | Jodo Library",
  },
  description:
    "Discover quiet study spaces or automate your reading room & abhyasika with visual floor maps, multi-shift billing, digital QR standee attendance, and instant notifications.",
  keywords: [
    "Jodo Library",
    "jodolibrary",
    "study library software India",
    "abhyasika management software",
    "reading room seat booking app",
    "library desk management",
    "QR attendance library",
  ],
  openGraph: {
    type: "website",
    url: "https://www.jodolibrary.in",
    title: "Jodo Library — Study spaces, made simple.",
    description:
      "All-in-one platform for Indian self-study libraries & aspirants: live desk maps, shift billing, entrance QR check-in, and smart discovery.",
    siteName: "Jodo Library",
    images: [{ url: "/images/logo.png", width: 800, height: 400, alt: "Jodo Library" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="min-h-dvh flex flex-col bg-[#F8FAFC] text-slate-900">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
