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
  applicationName: APP_NAME,
  title: {
    default: `${APP_NAME} — Your all-in-one life & finance app`,
    template: `%s | ${APP_NAME}`,
  },
  description:
    "Penny helps you track net worth, Cash, banks, e-wallets, budgets, recurring bills, schedules, and daily tasks in one calm mobile app — offline first, with optional cloud sync.",
  icons: {
    icon: "/favicon.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: `${APP_NAME} — Your all-in-one life & finance app`,
    description:
      "Penny helps you track net worth, accounts, budgets, recurring bills, schedules, and daily tasks in one calm mobile app.",
    url: SITE_URL,
    siteName: APP_NAME,
    images: [{ url: "/logo.png", width: 512, height: 512, alt: `${APP_NAME} Logo` }],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${APP_NAME} — Your all-in-one life & finance app`,
    description:
      "Track net worth, accounts, budgets, recurring bills, schedules, and daily tasks in one calm mobile app.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F4] text-[#0F172A]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
