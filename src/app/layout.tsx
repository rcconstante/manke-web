import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { APP_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Agila — Your all-in-one life & finance app",
    template: "%s | Agila",
  },
  description:
    "Track net worth, Cash, banks, e-wallets, budgets, recurring bills, schedules, and daily tasks in one calm mobile app — works offline first, with optional cloud sync.",
  icons: {
    icon: "/favicon.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Agila — Your all-in-one life & finance app",
    description:
      "Track net worth, accounts, budgets, recurring bills, schedules, and daily tasks in one calm mobile app.",
    url: SITE_URL,
    siteName: APP_NAME,
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Agila Logo" }],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FCF9] text-[#0F172A]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
