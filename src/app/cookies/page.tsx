import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { APP_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Notice",
  description: `Simple cookie notice for the ${APP_NAME} website.`,
};

export default function CookiesPage() {
  return (
    <LegalPageLayout
      active="cookies"
      title="Cookie Notice"
      subtitle={`How the ${APP_NAME} website uses cookies.`}
      lastUpdated="December 12, 2026"
    >
      <p className="font-semibold text-[#0F172A]">
        The {APP_NAME} website uses only basic, strictly necessary browser
        storage needed to load pages reliably. We do not use advertising cookies
        or cross-site trackers.
      </p>

      <p>
        You can clear or block cookies anytime in your browser settings. Because
        we do not run ad networks or behavioral tracking scripts on this site,
        browsing {APP_NAME} stays simple and private.
      </p>
    </LegalPageLayout>
  );
}
