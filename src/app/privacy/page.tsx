import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { APP_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Simple overview of how ${APP_NAME} handles your data.`,
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      active="privacy"
      title="Privacy Policy"
      subtitle={`Simple, clear privacy practices for ${APP_NAME}.`}
      lastUpdated="December 12, 2026"
    >
      <p className="font-semibold text-[#0F172A]">
        {APP_NAME} is offline first. Without an account, everything you enter
        stays strictly on your device and is never sent to our servers.
      </p>

      <p>
        If you choose to create an account for Cloud Backup &amp; Sync — using
        email and password, Sign in with Google, or Sign in with Apple — we
        store your display name, email address, authentication identifier (or
        securely hashed password), and the app data you choose to sync (accounts
        such as Cash, banks, and e-wallets, savings goals, loans, budgets,
        transactions, recurring bills, calendar events, tasks, and preferences)
        using Supabase so it stays backed up across your devices.
      </p>

      <p>
        When you use{" "}
        <strong className="font-semibold text-[#0F172A]">
          Sign in with Google
        </strong>
        , {APP_NAME} only requests basic authentication profile information
        (your email address and name) to create and identify your {APP_NAME}{" "}
        account. {APP_NAME} does not request access to your Google Drive, Gmail,
        Google Calendar, Contacts, or any other Google account data. Any
        information received from Google APIs is used solely to authenticate
        your {APP_NAME} account and is handled in accordance with the Google API
        Services User Data Policy, including its Limited Use requirements.
      </p>

      <p>
        Profile photos, scanned receipt images (receipt OCR runs locally on your
        device), local reminders, and App Lock credentials (biometrics or PIN)
        stay strictly on your device and are never transmitted to our servers.
      </p>

      <p>
        Subscriptions are processed by Apple App Store or Google Play and
        verified via RevenueCat using an anonymous app user ID. We never see or
        store your credit card or bank login credentials. If an unexpected error
        occurs, {APP_NAME} may send a minimal technical diagnostic report (error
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
          Home → ⚙️ Settings → Account → Delete Account
        </strong>{" "}
        (or read our{" "}
        <Link
          href="/delete-account"
          className="font-medium text-[#6E7833] underline transition hover:text-[#576026]"
        >
          account deletion guide
        </Link>
        ). Diagnostic logs are kept for up to 90 days and unlinked from deleted
        accounts.
      </p>

      <p>
        {APP_NAME} is not directed to children under 13. We will update this
        page if our privacy practices change. Questions about your privacy?
        Visit our{" "}
        <Link
          href="/support"
          className="font-medium text-[#6E7833] underline transition hover:text-[#576026]"
        >
          Support page
        </Link>{" "}
        or email{" "}
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="font-medium text-[#6E7833] underline transition hover:text-[#576026]"
        >
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
    </LegalPageLayout>
  );
}
