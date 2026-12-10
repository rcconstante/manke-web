import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Simple overview of how Agila handles your data.",
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      active="privacy"
      title="Privacy Policy"
      subtitle="Simple, clear privacy practices for Agila."
      lastUpdated="December 10, 2026"
    >
      <p className="font-semibold text-[#0F172A]">
        Agila is offline first. Without an account, everything you enter stays
        strictly on your device and is never sent to our servers.
      </p>

      <p>
        If you choose to create an account for Cloud Backup &amp; Sync, we store
        your name, email address, securely hashed password, and the app data you
        sync (accounts such as Cash, banks, and e-wallets, savings goals, loans,
        budgets, transactions, recurring bills, calendar events, tasks, and
        preferences) using Supabase so it stays backed up across your devices.
        Profile photos, local reminders, and App Lock credentials (biometrics or
        PIN) stay strictly on your device and are never transmitted to our
        servers.
      </p>

      <p>
        Subscriptions are processed by Apple App Store or Google Play and
        verified via RevenueCat using an anonymous app user ID. We never see or
        store your credit card or bank login credentials. If an unexpected error
        occurs, Agila may send a minimal technical diagnostic report (error
        code, platform, and OS version) without any of your financial entries.
      </p>

      <p>
        We never show ads, never track you across other apps or websites, and
        never sell or rent your personal information. Your synced data is
        encrypted in transit and isolated to your account.
      </p>

      <p>
        You stay in control of your data. You can export a JSON backup anytime
        in the app, or permanently delete your account and cloud data under{" "}
        <strong className="font-semibold text-[#0F172A]">
          Home → ⚙️ Settings → Delete Account
        </strong>{" "}
        (or read our{" "}
        <Link
          href="/delete-account"
          className="font-medium text-[#16A34A] underline transition hover:text-[#15803D]"
        >
          account deletion guide
        </Link>
        ). Diagnostic logs are kept for up to 90 days and unlinked from deleted
        accounts.
      </p>

      <p>
        Agila is not directed to children under 13. We will update this page if
        our privacy practices change. Questions about your privacy? Visit our{" "}
        <Link
          href="/support"
          className="font-medium text-[#16A34A] underline transition hover:text-[#15803D]"
        >
          Support page
        </Link>{" "}
        or email{" "}
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="font-medium text-[#16A34A] underline transition hover:text-[#15803D]"
        >
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
    </LegalPageLayout>
  );
}
