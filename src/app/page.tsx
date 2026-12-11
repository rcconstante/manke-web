import Image from "next/image";
import Link from "next/link";
import { StoreBadges } from "@/components/StoreBadges";
import { APP_NAME, APP_STORE_URL, PLAY_STORE_URL, SUPPORT_EMAIL } from "@/lib/site";

const FEATURE_CARDS = [
  {
    title: "See where your money goes",
    description:
      "Track Cash, 150+ banks & e-wallets, loans, savings goals, receipt scanning, and daily, weekly, or monthly budgets in one clear view.",
    image: "/features/penny-finance.webp",
    alt: "Penny finance, accounts, and receipt scanning illustration",
  },
  {
    title: "Keep your schedule organized",
    description:
      "Stay ahead of recurring bills with category icons, due-date reminders, and your weekly and monthly calendar organized together.",
    image: "/features/penny-calendar.webp",
    alt: "Penny calendar and recurring bills illustration",
  },
  {
    title: "Get things done every day",
    description:
      "Manage daily checklists, theme-matched home screen widgets, App Lock, and optional cloud sync with Google, Apple, or email sign-in.",
    image: "/features/penny-tasks.webp",
    alt: "Penny daily checklists, themes, and widgets illustration",
  },
];

const APP_SCREENSHOTS = [
  {
    src: "/screenshots/01-penny-home-dashboard.webp",
    alt: "Penny Home Dashboard — Your day and budget in one place",
  },
  {
    src: "/screenshots/02-penny-finance-accounts.webp",
    alt: "Penny Spending & Budgets — Track remaining balance, income, expenses, and categories",
  },
  {
    src: "/screenshots/03-penny-recurring-bills.webp",
    alt: "Penny Recurring Bills — Never miss a recurring bill",
  },
  {
    src: "/screenshots/04-penny-calendar-schedule.webp",
    alt: "Penny Calendar — Stay on top of every schedule",
  },
  {
    src: "/screenshots/05-penny-themes-settings.webp",
    alt: "Penny Themes & Settings — Make Penny truly yours",
  },
  {
    src: "/screenshots/06-penny-home-widgets.webp",
    alt: "Penny Home Screen Widgets — Live budget, bills, and tasks on your home screen",
  },
];

const HERO_AVATARS = [
  "/avatars/avatar-1.webp",
  "/avatars/avatar-2.webp",
  "/avatars/avatar-3.webp",
  "/avatars/avatar-4.webp",
  "/avatars/avatar-5.webp",
];

function PillIcon({
  kind,
}: {
  kind: "accounts" | "budgets" | "bills" | "offline";
}) {
  if (kind === "accounts") {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0"
      >
        <rect
          x="2"
          y="3.5"
          width="12"
          height="9"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M10.5 8h2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === "budgets") {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0"
      >
        <circle
          cx="8"
          cy="8"
          r="5.75"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="8"
          cy="8"
          r="2.25"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }
  if (kind === "bills") {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0"
      >
        <rect
          x="2.5"
          y="3"
          width="11"
          height="10.5"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M5.5 1.8v2.4M10.5 1.8v2.4M2.5 6.2h11"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0"
    >
      <rect
        x="4.25"
        y="1.75"
        width="7.5"
        height="12.5"
        rx="1.75"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M7 11.75h2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HomePage() {
  const isComingSoon = !APP_STORE_URL && !PLAY_STORE_URL;

  return (
    <div className="bg-[#FAF9F4]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 right-0 h-[520px] w-[520px] rounded-full bg-[#E6EED0]/85 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-20 sm:px-8 sm:pt-16 sm:pb-24 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0F172A] sm:text-5xl lg:text-[56px]">
              {APP_NAME} — your{" "}
              <span className="inline-block rounded-full bg-[#576026] px-5 py-1 text-white shadow-sm">
                all-in-one
              </span>{" "}
              <span className="block sm:inline">life &amp; finance app.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-[1.9] text-[#475569] sm:text-[18px]">
              Track{" "}
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2F6E4] px-2.5 py-0.5 text-[0.92em] font-semibold text-[#576026]">
                <PillIcon kind="accounts" />
                Cash, banks, e-wallets &amp; net worth
              </span>
              , set daily, weekly &amp; monthly{" "}
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#E6EED0] px-2.5 py-0.5 text-[0.92em] font-semibold text-[#444B1B]">
                <PillIcon kind="budgets" />
                budgets
              </span>
              , and stay ahead of{" "}
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF3C7] px-2.5 py-0.5 text-[0.92em] font-semibold text-[#B45309]">
                <PillIcon kind="bills" />
                recurring bills, calendar &amp; tasks
              </span>
              . {APP_NAME} works{" "}
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2F6E4] px-2.5 py-0.5 text-[0.92em] font-semibold text-[#6E7833]">
                <PillIcon kind="offline" />
                offline-first
              </span>{" "}
              for complete privacy, with optional Google, Apple, or email
              sign-in for cloud backup and sync.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <StoreBadges />
              <Link
                href="/playground"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D8E3B9] bg-[#F2F6E4] px-4 py-3 text-sm font-bold text-[#576026] transition hover:bg-[#E6EED0]"
              >
                <span>◆</span>
                Interactive Wireframe
              </Link>
            </div>

            {/* Avatar Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <div className="flex -space-x-2.5">
                {HERO_AVATARS.map((src, idx) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`${APP_NAME} user avatar ${idx + 1}`}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-white bg-[#F2F6E4] object-cover shadow-sm"
                  />
                ))}
              </div>
              <p className="text-sm text-[#475569]">
                <strong className="font-semibold text-[#0F172A]">
                  Offline-first &amp; private
                </strong>{" "}
                — with optional cloud sync, on-device receipt scan, App Lock
                &amp; live widgets.
              </p>
            </div>
          </div>

          {/* Right Angled Realistic iPhone Mockup */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative">
              {/* Soft Penny Olive Green backdrop aura */}
              <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#848F44]/22 via-[#6E7833]/15 to-transparent blur-2xl" />

              {/* Sleek iPhone 16 Pro frame */}
              <div className="relative w-[278px] rotate-[3deg] rounded-[46px] border-[7px] border-[#1D1B24] bg-[#110F18] p-[6px] shadow-[0_30px_70px_-15px_rgba(85,93,35,0.28)] ring-1 ring-black/15 transition duration-500 hover:rotate-[1deg] sm:w-[304px]">
                {/* Side buttons */}
                <div className="pointer-events-none absolute top-24 -left-[10px] h-8 w-[3px] rounded-l bg-[#2D2A37]" />
                <div className="pointer-events-none absolute top-36 -left-[10px] h-12 w-[3px] rounded-l bg-[#2D2A37]" />
                <div className="pointer-events-none absolute top-32 -right-[10px] h-16 w-[3px] rounded-r bg-[#2D2A37]" />

                <div className="relative overflow-hidden rounded-[36px] bg-white">
                  {/* iOS Status Bar + Dynamic Island */}
                  <div className="flex items-center justify-between bg-[#E6EED0] px-5 pt-2.5 pb-1.5">
                    <span className="text-[11px] font-bold tracking-tight text-[#0F172A]">
                      9:41
                    </span>
                    <div className="h-[18px] w-[76px] rounded-full bg-[#110F18]" />
                    <div className="flex items-center gap-1 text-[#0F172A]">
                      <span className="h-2 w-2 rounded-full bg-[#0F172A]/80" />
                      <span className="h-2.5 w-4 rounded-[3px] border border-[#0F172A]/80 p-[1px]">
                        <span className="block h-full w-full rounded-[1px] bg-[#0F172A]" />
                      </span>
                    </div>
                  </div>

                  {/* Actual Penny Home Dashboard Screenshot */}
                  <Image
                    src="/screens/home-hero.webp"
                    alt={`${APP_NAME} Home Dashboard running on iPhone`}
                    width={720}
                    height={1560}
                    priority
                    className="block h-auto w-full"
                  />
                </div>
              </div>

              {/* Floating Penny Icon Badge */}
              <div className="absolute -bottom-3 -left-6 flex items-center gap-2.5 rounded-2xl border border-[#D8E3B9] bg-white/95 px-3.5 py-2.5 shadow-[0_14px_30px_rgba(85,93,35,0.16)] backdrop-blur-sm">
                <Image
                  src="/logo.png"
                  alt={`${APP_NAME} App Icon`}
                  width={34}
                  height={34}
                  className="rounded-xl shadow-sm"
                />
                <div className="text-left">
                  <p className="text-xs font-bold text-[#0F172A]">{APP_NAME}</p>
                  <p className="text-[11px] font-medium text-[#6E7833]">
                    Plan · Track · Spend
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Feature Cards */}
      <section
        id="features"
        className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {FEATURE_CARDS.map((card) => (
            <div
              key={card.title}
              className="flex flex-col rounded-[28px] border border-[#E2E8F0] bg-white p-8 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_32px_rgba(104,114,43,0.06)] transition duration-200 hover:-translate-y-0.5 hover:border-[#D8E3B9] hover:shadow-[0_16px_38px_rgba(104,114,43,0.14)]"
            >
              <div className="mx-auto flex h-36 w-36 items-center justify-center">
                <Image
                  src={card.image}
                  alt={card.alt}
                  width={160}
                  height={160}
                  className="h-36 w-36 object-contain"
                />
              </div>
              <h2 className="mt-5 text-lg font-bold tracking-tight text-[#0F172A]">
                {card.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Full-Width App Store Screenshot Showcase */}
      <section id="screenshots" className="py-10 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:pb-0">
            {APP_SCREENSHOTS.map((shot) => (
              <div
                key={shot.src}
                className="w-[245px] shrink-0 snap-center overflow-hidden rounded-[26px] border border-[#D8E3B9] bg-[#F2F6E4] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.14)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-12px_rgba(104,114,43,0.24)] sm:w-[270px] lg:w-auto"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={720}
                  height={1560}
                  className="block aspect-[1290/2796] h-auto w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Video */}
      <section
        id="video"
        className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16"
      >
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            See {APP_NAME} in action
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#64748B]">
            Net worth, accounts, budgets, bills, schedules, tasks, and live
            widgets — all in one place.
          </p>
        </div>
        <div className="mx-auto mt-8 w-full max-w-[340px] overflow-hidden rounded-[32px] border border-[#D8E3B9] bg-[#F2F6E4] shadow-[0_22px_44px_-12px_rgba(104,114,43,0.22)]">
          <video
            className="block aspect-[9/16] h-auto w-full"
            src="/video/penny-promo.mp4"
            poster="/video/penny-promo-poster.webp"
            controls
            playsInline
            preload="none"
          >
            <track
              kind="captions"
              src="/video/penny-promo.vtt"
              srcLang="en"
              label="English"
            />
          </video>
        </div>
      </section>

      {/* Support & Contact Strip */}
      <section
        id="contact"
        className="mx-auto max-w-4xl px-5 py-6 sm:px-8 sm:py-8"
      >
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-[#E2E8F0] bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_28px_rgba(104,114,43,0.06)] sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-lg">
            <p className="text-xs font-bold tracking-[0.14em] text-[#6E7833] uppercase">
              Support &amp; Privacy
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A]">
              Questions about {APP_NAME}? We&apos;re here to help.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              Get help with cloud sync, Google or Apple sign-in, restoring{" "}
              {APP_NAME} VIP, widgets, backups, or privacy — or reach our
              support team directly by email.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/support"
              className="inline-flex items-center justify-center rounded-xl bg-[#6E7833] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#576026]"
            >
              Visit Support
            </Link>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex items-center justify-center rounded-xl border border-[#D8E3B9] bg-[#F2F6E4] px-4 py-2.5 text-sm font-semibold text-[#576026] transition hover:bg-[#E6EED0]"
            >
              {SUPPORT_EMAIL}
            </a>
            <Link
              href="/privacy"
              className="inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#475569] transition hover:border-[#D8E3B9] hover:text-[#0F172A]"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Download / Community Card */}
      <section
        id="download"
        className="mx-auto max-w-4xl px-5 pt-6 pb-20 sm:px-8 sm:pt-8 sm:pb-28"
      >
        <div className="relative overflow-hidden rounded-[32px] border border-[#D8E3B9] bg-[#F2F6E4] px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Decorative Floating Penny Avatars */}
          <Image
            src="/avatars/avatar-1.webp"
            alt=""
            aria-hidden="true"
            width={58}
            height={58}
            className="pointer-events-none absolute top-8 left-10 hidden h-14 w-14 rounded-full border-4 border-white/90 bg-[#E6EED0] object-cover shadow-md md:block"
          />
          <Image
            src="/avatars/avatar-3.webp"
            alt=""
            aria-hidden="true"
            width={44}
            height={44}
            className="pointer-events-none absolute top-14 left-36 hidden h-10 w-10 rounded-full border-[3px] border-white/90 bg-[#FAF8F3] object-cover shadow-sm lg:block"
          />
          <Image
            src="/avatars/avatar-5.webp"
            alt=""
            aria-hidden="true"
            width={48}
            height={48}
            className="pointer-events-none absolute bottom-10 left-20 hidden h-12 w-12 rounded-full border-[3px] border-white/90 bg-[#E6EED0] object-cover shadow-md md:block"
          />
          <Image
            src="/avatars/avatar-2.webp"
            alt=""
            aria-hidden="true"
            width={52}
            height={52}
            className="pointer-events-none absolute top-10 right-24 hidden h-12 w-12 rounded-full border-[3px] border-white/90 bg-[#FEF3C7] object-cover shadow-md md:block"
          />
          <Image
            src="/avatars/avatar-4.webp"
            alt=""
            aria-hidden="true"
            width={42}
            height={42}
            className="pointer-events-none absolute bottom-12 right-36 hidden h-10 w-10 rounded-full border-[3px] border-white/90 bg-[#E6EED0] object-cover shadow-sm lg:block"
          />
          <Image
            src="/avatars/avatar-6.webp"
            alt=""
            aria-hidden="true"
            width={58}
            height={58}
            className="pointer-events-none absolute bottom-8 right-10 hidden h-14 w-14 rounded-full border-4 border-white/90 bg-[#FAF8F3] object-cover shadow-md md:block"
          />

          <div className="relative mx-auto max-w-lg">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Bring calm to your routine with {APP_NAME}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Plan your days, track net worth and savings, and stay ahead of
              bills — all in one clean app built for iOS and Android.
            </p>

            <div className="mt-8">
              <StoreBadges align="center" />
            </div>

            {isComingSoon ? (
              <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#576026] ring-1 ring-[#D8E3B9]">
                <span className="h-2 w-2 rounded-full bg-[#6E7833]" />
                Launching soon on the App Store &amp; Google Play
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
