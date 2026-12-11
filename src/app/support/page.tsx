import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support & Contact",
  description: `Get help with ${APP_NAME} — cloud backup & sync, Google & Apple sign-in, ${APP_NAME} VIP subscriptions, home screen widgets, JSON backups, and account management.`,
};

const HELP_TOPICS = [
  {
    title: "Cloud Backup & Sync (Google, Apple, or Email)",
    description: `${APP_NAME} works offline first with no account required. To sync your accounts, budgets, bills, calendar events, and tasks across devices, open Home → ⚙️ Settings → Account → Cloud Backup & Sync and sign in with Google, Apple, or email. Your data syncs automatically whenever you are online.`,
  },
  {
    title: `Restoring ${APP_NAME} VIP Subscriptions`,
    description: `Reinstalled ${APP_NAME} or switched phones? Open Home → ⚙️ Settings → Account → ${APP_NAME} VIP and tap Restore Purchases using the same Apple ID or Google Play account. You can manage renewals or cancellations anytime in your Apple App Store or Google Play subscription settings.`,
  },
  {
    title: "Home Screen Widgets Refresh",
    description: `Add ${APP_NAME}'s light, theme-matched widgets for live budget, upcoming bills, and daily tasks directly from your iOS or Android home screen widget picker. If a widget looks out of date, open ${APP_NAME} once to trigger a fresh snapshot or switch themes in Settings to refresh immediately.`,
  },
  {
    title: "Exporting & Importing JSON Backups",
    description: `Keep an offline copy of your entire ${APP_NAME} workspace anytime. Go to Home → ⚙️ Settings → Backup & Export to export a portable JSON backup of your Cash, banks, e-wallets, loans, savings goals, transactions, bills, calendar events, and tasks — or import an existing backup onto a new device.`,
  },
  {
    title: "Deleting an Account",
    description: `You can delete your cloud account immediately in-app via Home → ⚙️ Settings → Account → Delete Account, choosing either Delete Account Only (keeps local data on your phone) or Delete Everything. See our full step-by-step account deletion guide below if you no longer have the app installed.`,
    link: {
      href: "/delete-account",
      label: "Read the Account Deletion Guide →",
    },
  },
];

export default function SupportPage() {
  return (
    <div className="bg-[#FAF9F4]">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        {/* Header */}
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.14em] text-[#6E7833] uppercase">
            Support &amp; Contact
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
            How can we help?
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#64748B]">
            Find quick answers for {APP_NAME}&apos;s features, or contact our
            team directly for account, billing, or technical assistance.
          </p>
        </header>

        {/* Direct Contact Card */}
        <section
          aria-labelledby="direct-contact-heading"
          className="mt-12 rounded-[28px] border border-[#D8E3B9] bg-[#F2F6E4] p-7 sm:p-9"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-lg">
              <h2
                id="direct-contact-heading"
                className="text-2xl font-extrabold tracking-tight text-[#0F172A]"
              >
                Direct Email Support
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Reach us anytime at{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-[#576026] underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                . To help us resolve your request faster, please include your
                device model, iOS or Android version, and a short description of
                what happened.
              </p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1 text-xs font-semibold text-[#576026] ring-1 ring-[#D8E3B9]">
                <span className="h-2 w-2 rounded-full bg-[#6E7833]" />
                Typical response time: within 1–2 business days
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=${APP_NAME}%20Support%20Request`}
                className="inline-flex items-center justify-center rounded-xl bg-[#6E7833] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#576026]"
              >
                Email Support
              </a>
            </div>
          </div>
        </section>

        {/* Quick Help Topics */}
        <section aria-labelledby="quick-help-heading" className="mt-14">
          <div className="flex items-baseline justify-between">
            <h2
              id="quick-help-heading"
              className="text-2xl font-extrabold tracking-tight text-[#0F172A]"
            >
              Quick help topics
            </h2>
          </div>

          <div className="mt-6 grid gap-5">
            {HELP_TOPICS.map((topic) => (
              <div
                key={topic.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:border-[#D8E3B9]"
              >
                <h3 className="text-lg font-bold tracking-tight text-[#0F172A]">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                  {topic.description}
                </p>
                {topic.link ? (
                  <p className="mt-3">
                    <Link
                      href={topic.link.href}
                      className="text-sm font-semibold text-[#6E7833] transition hover:text-[#576026]"
                    >
                      {topic.link.label}
                    </Link>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        {/* Helpful Links Footer */}
        <section className="mt-14 border-t border-[#E2E8F0] pt-8">
          <p className="text-xs font-bold tracking-[0.12em] text-[#64748B] uppercase">
            Helpful Links
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <Link
              href="/privacy"
              className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 font-medium text-[#475569] transition hover:border-[#D8E3B9] hover:text-[#0F172A]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 font-medium text-[#475569] transition hover:border-[#D8E3B9] hover:text-[#0F172A]"
            >
              Terms of Use
            </Link>
            <Link
              href="/delete-account"
              className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 font-medium text-[#475569] transition hover:border-[#D8E3B9] hover:text-[#0F172A]"
            >
              Delete Account
            </Link>
            <Link
              href="/playground"
              className="rounded-xl border border-[#D8E3B9] bg-[#F2F6E4] px-4 py-2 font-semibold text-[#576026] transition hover:bg-[#E6EED0]"
            >
              ◆ Interactive Wireframe
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
