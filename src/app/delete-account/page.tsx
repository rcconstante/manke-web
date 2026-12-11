import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { APP_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete Your Account",
  description: `How to delete your ${APP_NAME} account and synced data.`,
};

export default function DeleteAccountPage() {
  return (
    <LegalPageLayout
      active="delete-account"
      title="Delete Your Account"
      subtitle={`Permanently remove your ${APP_NAME} account and cloud data anytime.`}
      lastUpdated="December 12, 2026"
    >
      <p className="font-semibold text-[#0F172A]">
        You can delete your {APP_NAME} account directly inside the app in just a
        few taps — deletion takes effect immediately.
      </p>

      <p>
        Open {APP_NAME}, sign in to your account, and go to{" "}
        <strong className="font-semibold text-[#0F172A]">
          Home → ⚙️ Settings → Account → Delete Account
        </strong>
        . Choose{" "}
        <strong className="font-semibold text-[#0F172A]">
          Delete Account Only
        </strong>{" "}
        to keep your local data on your phone, or{" "}
        <strong className="font-semibold text-[#0F172A]">
          Delete Everything
        </strong>{" "}
        to erase both your cloud account and local entries.
      </p>

      <p>
        Deleting your account permanently removes your sign-in credentials
        (email, Google, or Apple link) and all cloud-synced accounts, savings
        goals, loans, budgets, transactions, recurring bills, calendar events,
        and tasks. If you have an active {APP_NAME} VIP subscription, remember
        to cancel it separately in your Apple App Store or Google Play
        subscription settings.
      </p>

      <p>
        No longer have the app installed? Email{" "}
        <a
          href={`mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20${APP_NAME}%20account`}
          className="font-medium text-[#6E7833] underline transition hover:text-[#576026]"
        >
          {SUPPORT_EMAIL}
        </a>{" "}
        from your {APP_NAME} account email with the subject &ldquo;Delete my{" "}
        {APP_NAME} account&rdquo; and we will delete it within 7 days.
      </p>
    </LegalPageLayout>
  );
}
