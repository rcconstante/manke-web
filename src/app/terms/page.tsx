import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { APP_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Simple terms for using ${APP_NAME}.`,
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      active="terms"
      title="Terms of Use"
      subtitle={`Simple terms for using ${APP_NAME}.`}
      lastUpdated="December 12, 2026"
    >
      <p className="font-semibold text-[#0F172A]">
        {APP_NAME} is a personal planning and finance app for everyday
        individual use. You are responsible for how you use the app and for
        keeping your device, App Lock credentials, account login, and backups
        secure.
      </p>

      <p>
        {APP_NAME} works offline on your device and supports optional cloud
        backup and sync across devices. Access to the full {APP_NAME} workspace
        — including accounts, savings goals, daily/weekly/monthly budgets,
        recurring bills, calendar schedules, daily tasks, custom themes, live
        home screen widgets, and extended insights — is available through{" "}
        {APP_NAME} VIP plans (monthly, yearly with an eligible introductory free
        trial, or a one-time lifetime purchase).
      </p>

      <p>
        Purchases and subscriptions are billed through the Apple App Store or
        Google Play, and renewals, cancellations, and refunds are handled by
        Apple or Google under their own terms. Subscriptions renew automatically
        unless canceled in your App Store or Google Play account settings at
        least 24 hours before the end of the current period.
      </p>

      <p>
        Optional cloud sync (via email, Google Sign-In, or Sign in with Apple)
        depends on an internet connection and third-party hosting services. We
        may update, improve, or change optional cloud features if needed for
        technical, security, or product reasons.
      </p>

      <p>
        {APP_NAME} is intended for personal organization only and does not
        connect directly to financial institutions or provide financial, tax, or
        legal advice. The app is provided &ldquo;as is&rdquo; without
        warranties, and we are not liable for missed payments, budgeting
        discrepancies, or indirect damages from using the app.
      </p>

      <p>
        We may update these terms from time to time. Continued use of {APP_NAME}{" "}
        after changes are posted means you accept the updated terms. Questions?
        Visit{" "}
        <Link
          href="/support"
          className="font-medium text-[#6E7833] underline transition hover:text-[#576026]"
        >
          Support
        </Link>{" "}
        or contact us at{" "}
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
