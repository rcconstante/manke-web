"use client";

import { useMemo, useState } from "react";
import {
  RealPhoneFrame,
  type PhoneHotspot,
  type RealScreenCapture,
} from "./RealPhoneFrame";

export type PrototypeScreenId =
  | "onboarding"
  | "home"
  | "quick-add"
  | "calendar"
  | "budget"
  | "account-detail"
  | "tasks"
  | "settings"
  | "notifications"
  | "add-event"
  | "add-bill"
  | "add-transaction"
  | "bill-detail"
  | "add-task"
  | "reports"
  | "account"
  | "appearance"
  | "themes"
  | "widgets"
  | "data-backup"
  | "language"
  | "about"
  | "signin";

interface ScreenMeta {
  id: PrototypeScreenId;
  badge: string;
  title: string;
  note: string;
  isModal: boolean;
  defaultBack: PrototypeScreenId;
}

const SCREEN_META: Record<PrototypeScreenId, ScreenMeta> = {
  onboarding: {
    id: "onboarding",
    badge: "Onboarding",
    title: "Welcome to Penny",
    note: "Offline-first entry with zero forced account wall. Tap Get Started to enter the live Penny dashboard.",
    isModal: false,
    defaultBack: "home",
  },
  home: {
    id: "home",
    badge: "Tab 1 · Home",
    title: "Home Dashboard",
    note: "Finance-first Home with Total Net Worth, balanced 2×2 My Accounts grid (with View more), Monthly Budget card, Upcoming Payments / Today's Schedule / Tasks rows, Recent Transactions, and floating pill nav with smart center +.",
    isModal: false,
    defaultBack: "home",
  },
  "quick-add": {
    id: "quick-add",
    badge: "Smart + Menu",
    title: "Home Quick Add Menu",
    note: "Tapping the center green + button on Home rotates it into × and reveals 7 one-tap shortcuts: Expense, Income, Transfer, Account, Bill, Event, and Task.",
    isModal: true,
    defaultBack: "home",
  },
  calendar: {
    id: "calendar",
    badge: "Tab 2 · Calendar",
    title: "Calendar & Schedule",
    note: "Toggle between Month and Week views at the top, or tap the green + button to open the New Event sheet.",
    isModal: false,
    defaultBack: "home",
  },
  budget: {
    id: "budget",
    badge: "Tab 3 · Finance",
    title: "Finance · Savings, Bills & Transactions",
    note: "Switch between Savings & Accounts (Net worth, Cash, and My accounts grouped by E-wallets, Banks, Loans, Insurance, Assets, Receivables & Payables), Bills, and Transactions (Daily/Weekly/Monthly Budget, Income/Expense/Transfer & By Category). Tap any account row to open Account Detail.",
    isModal: false,
    defaultBack: "home",
  },
  "account-detail": {
    id: "account-detail",
    badge: "Finance Sheet",
    title: "Account Detail",
    note: "Opened by tapping any account in Finance → Savings. View live balance, activity history, and Transfer / Edit / Delete quick actions. Tap ✕ or backdrop to dismiss.",
    isModal: true,
    defaultBack: "budget",
  },
  tasks: {
    id: "tasks",
    badge: "Tab 4 · Tasks",
    title: "Tasks & Productivity",
    note: "Tap the task rows to tick items off live (0% → 1st ticked → 25%+ progress), or tap + to open the New Task form.",
    isModal: false,
    defaultBack: "home",
  },
  settings: {
    id: "settings",
    badge: "Top-Right ⚙️ · Settings",
    title: "Settings Menu",
    note: "Opened from the top-right ⚙️ gear next to the notification bell on Home (with a top-left back arrow to return Home). Manage Account, Appearance, Color Theme, Widgets, Currency, Notifications, Security, Backup & Export, Subscription, and About Penny.",
    isModal: false,
    defaultBack: "home",
  },
  notifications: {
    id: "notifications",
    badge: "Home Modal",
    title: "Notifications",
    note: "Shows bill due reminders and today's scheduled events. Tap an alert to jump straight to it, or tap ✕ to return.",
    isModal: true,
    defaultBack: "home",
  },
  "add-event": {
    id: "add-event",
    badge: "Calendar Sheet",
    title: "New Event Form",
    note: "Bottom sheet with title, date, start/end time, recurrence, reminder alerts, location, and category. Tap ✕ or backdrop to dismiss.",
    isModal: true,
    defaultBack: "calendar",
  },
  "add-bill": {
    id: "add-bill",
    badge: "Finance Sheet",
    title: "Add Recurring Bill Form",
    note: "Create or edit recurring bills with due dates, monthly/weekly/yearly cadence, category icons, and advance reminders. Tap ✕ or backdrop to close.",
    isModal: true,
    defaultBack: "budget",
  },
  "add-transaction": {
    id: "add-transaction",
    badge: "Finance Sheet",
    title: "Add Transaction Form",
    note: "Log Expense or Income in seconds with Cash & bank/e-wallet account chips, category chips, date picker, and optional notes. Tap ✕ or backdrop to close.",
    isModal: true,
    defaultBack: "budget",
  },
  "bill-detail": {
    id: "bill-detail",
    badge: "Finance Modal",
    title: "Bill Detail & Payment Sync",
    note: "Tap Mark Paid / Mark Unpaid to toggle payment state live (synced straight to Finance), edit with the pencil, or tap ✕ to return.",
    isModal: true,
    defaultBack: "budget",
  },
  "add-task": {
    id: "add-task",
    badge: "Tasks Sheet",
    title: "New Task Form",
    note: "Add a checklist item with optional due date/time, reminder alert, priority level, and notes. Tap ✕ or backdrop to close.",
    isModal: true,
    defaultBack: "tasks",
  },
  reports: {
    id: "reports",
    badge: "Finance Modal",
    title: "Reports & Insights",
    note: "6-month cash flow, savings rate, category breakdown, and bills summary. Tap the lower cards to scroll between top and bottom views.",
    isModal: true,
    defaultBack: "budget",
  },
  account: {
    id: "account",
    badge: "Settings Sub-Screen",
    title: "Account & Cloud Sync",
    note: "Manage profile, Penny VIP, promo code, and optional Cloud Backup & Sync. Tap Cloud Backup or Log In to open Sign In.",
    isModal: true,
    defaultBack: "settings",
  },
  appearance: {
    id: "appearance",
    badge: "Settings Sub-Screen",
    title: "Preferences",
    note: "Currency selector (32+ currencies), budget period & cap, and local notification & reminder switches. Tap < to go back.",
    isModal: true,
    defaultBack: "settings",
  },
  themes: {
    id: "themes",
    badge: "Settings Sheet",
    title: "Appearance & Themes",
    note: "System / Light / Dark mode plus curated Penny Olive Green & accent color palettes. Tap Light, Dark, or Accent to preview live.",
    isModal: true,
    defaultBack: "settings",
  },
  widgets: {
    id: "widgets",
    badge: "Settings Modal",
    title: "Home Screen Widget Studio",
    note: "Live light-style theme-colored previews of Budget, Upcoming Bills, Calendar, and Pending Tasks Home Screen widgets synced from local data. Tap < to return to Settings.",
    isModal: true,
    defaultBack: "settings",
  },
  "data-backup": {
    id: "data-backup",
    badge: "Settings Sub-Screen",
    title: "Data & Backup",
    note: "Optional Cloud Backup & Sync, JSON/CSV export & restore, reset demo data, and clear local workspace. Tap Cloud Backup to open Sign In.",
    isModal: true,
    defaultBack: "settings",
  },
  language: {
    id: "language",
    badge: "Settings Sheet",
    title: "Language Sheet",
    note: "Language selection sheet anchored cleanly over Settings. Tap ✕ or the dimmed backdrop to close.",
    isModal: true,
    defaultBack: "settings",
  },
  about: {
    id: "about",
    badge: "Settings Sub-Screen",
    title: "About Penny",
    note: "App version 1.0.0, website, Terms of Service, Privacy Policy, Open Source License, and store rating links. Tap < to go back.",
    isModal: true,
    defaultBack: "settings",
  },
  signin: {
    id: "signin",
    badge: "Cloud Sync Auth",
    title: "Sign In to Cloud Sync",
    note: "Optional email & password authentication for backing up and syncing Penny data across devices. Tap < to return.",
    isModal: true,
    defaultBack: "account",
  },
};

const QUICK_JUMP_MAIN: { id: PrototypeScreenId; label: string }[] = [
  { id: "onboarding", label: "Onboarding" },
  { id: "home", label: "Home" },
  { id: "calendar", label: "Calendar" },
  { id: "budget", label: "Finance" },
  { id: "tasks", label: "Tasks" },
  { id: "settings", label: "Settings ⚙️" },
];

const QUICK_JUMP_MODALS: { id: PrototypeScreenId; label: string }[] = [
  { id: "quick-add", label: "Quick Add Menu" },
  { id: "notifications", label: "Notifications" },
  { id: "add-event", label: "New Event Form" },
  { id: "account-detail", label: "Account Detail" },
  { id: "add-transaction", label: "Add Transaction Form" },
  { id: "bill-detail", label: "Bill Detail" },
  { id: "add-bill", label: "Add Bill Form" },
  { id: "add-task", label: "New Task Form" },
  { id: "reports", label: "Reports & Insights" },
];

const QUICK_JUMP_SETTINGS: { id: PrototypeScreenId; label: string }[] = [
  { id: "account", label: "Account" },
  { id: "themes", label: "Appearance & Themes" },
  { id: "appearance", label: "Preferences" },
  { id: "widgets", label: "Widget Studio" },
  { id: "data-backup", label: "Data & Backup" },
  { id: "language", label: "Language" },
  { id: "about", label: "About Penny" },
  { id: "signin", label: "Sign In" },
];

export function InteractivePhonePrototype({
  appearance,
  onAppearanceChange,
  initialScreen = "home",
}: {
  appearance: "light" | "dark";
  onAppearanceChange: (next: "light" | "dark") => void;
  initialScreen?: PrototypeScreenId;
}) {
  const [screen, setScreen] = useState<PrototypeScreenId>(initialScreen);
  const [history, setHistory] = useState<PrototypeScreenId[]>([]);
  const [showHotspots, setShowHotspots] = useState(false);

  // Interactive per-screen real capture states
  const [calendarView, setCalendarView] = useState<"week" | "month">("week");
  const [budgetTab, setBudgetTab] = useState<
    "savings" | "bills" | "transactions" | "categories"
  >("savings");
  const [billPaid, setBillPaid] = useState(false);
  const [taskStep, setTaskStep] = useState<0 | 1 | 2>(0);
  const [reportsBottom, setReportsBottom] = useState(false);
  const [themeAccent, setThemeAccent] = useState<"green" | "accent">("green");
  const [lastFeedback, setLastFeedback] = useState<string>(
    "Tap directly inside the phone screen or use Quick Jump."
  );

  const meta = SCREEN_META[screen];

  const navigateTab = (target: PrototypeScreenId, feedback?: string) => {
    setHistory([]);
    setScreen(target);
    if (feedback) setLastFeedback(feedback);
  };

  const openModal = (target: PrototypeScreenId, feedback?: string) => {
    setHistory((prev) => [...prev, screen]);
    setScreen(target);
    if (feedback) setLastFeedback(feedback);
  };

  const goBack = (feedback?: string) => {
    if (history.length > 0) {
      const previous = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setScreen(previous);
      setLastFeedback(feedback ?? `Returned to ${SCREEN_META[previous].title}`);
      return;
    }
    const fallback = meta.defaultBack;
    setScreen(fallback);
    setLastFeedback(feedback ?? `Returned to ${SCREEN_META[fallback].title}`);
  };

  const quickJump = (target: PrototypeScreenId) => {
    const targetMeta = SCREEN_META[target];
    if (targetMeta.isModal || target === "settings") {
      setHistory([targetMeta.defaultBack]);
    } else {
      setHistory([]);
    }
    setScreen(target);
    setLastFeedback(`Jumped to ${targetMeta.title}`);
  };

  // Resolve exact real WebP capture + topBg for current state
  const capture: RealScreenCapture = useMemo(() => {
    const isDark = appearance === "dark";

    switch (screen) {
      case "onboarding":
        return {
          src: "/playground/00-onboarding.webp",
          label: "Welcome",
          topBg: "#FAF8F3",
          darkStatusBar: false,
        };
      case "home":
        return isDark
          ? {
              src: "/playground/01-home-dark.webp",
              label: "Home · Dark",
              topBg: "#1E2114",
              darkStatusBar: true,
            }
          : {
              src: "/playground/01-home-light.webp",
              label: "Home · Light",
              topBg: "#E6EED0",
            };
      case "quick-add":
        return {
          src: "/playground/01-home-quickadd.webp",
          label: "Home · Quick Add",
          topBg: "#878B7B",
          darkStatusBar: true,
        };
      case "calendar":
        if (calendarView === "month") {
          return {
            src: "/playground/02-calendar-month.webp",
            label: "Calendar · Month",
            topBg: "#E6EED0",
          };
        }
        return isDark
          ? {
              src: "/playground/02-calendar-dark.webp",
              label: "Calendar · Dark",
              topBg: "#1E2114",
              darkStatusBar: true,
            }
          : {
              src: "/playground/02-calendar-week.webp",
              label: "Calendar · Week",
              topBg: "#E6EED0",
            };
      case "budget":
        if (budgetTab === "transactions") {
          return {
            src: "/playground/03-budget-transactions.webp",
            label: "Finance · Transactions",
            topBg: "#E6EED0",
          };
        }
        if (budgetTab === "categories") {
          return {
            src: "/playground/03-budget-categories.webp",
            label: "Finance · Categories",
            topBg: "#E6EED0",
          };
        }
        if (budgetTab === "bills") {
          return {
            src: "/playground/03-budget-bills.webp",
            label: "Finance · Bills",
            topBg: "#E6EED0",
          };
        }
        return isDark
          ? {
              src: "/playground/03-budget-dark.webp",
              label: "Finance · Dark",
              topBg: "#1E2114",
              darkStatusBar: true,
            }
          : {
              src: "/playground/03-finance-savings.webp",
              label: "Finance · Savings & Accounts",
              topBg: "#E6EED0",
            };
      case "account-detail":
        return {
          src: "/playground/03-account-detail.webp",
          label: "Account Detail",
          topBg: "#7A7F6E",
          darkStatusBar: true,
        };
      case "tasks":
        if (taskStep === 1) {
          return {
            src: "/playground/05-tasks-tick1.webp",
            label: "Tasks · 1st Ticked",
            topBg: "#E6EED0",
          };
        }
        if (taskStep === 2) {
          return {
            src: "/playground/05-tasks-progress.webp",
            label: "Tasks · 25%+ Progress",
            topBg: "#E6EED0",
          };
        }
        return isDark
          ? {
              src: "/playground/05-tasks-dark.webp",
              label: "Tasks · Dark",
              topBg: "#1E2114",
              darkStatusBar: true,
            }
          : {
              src: "/playground/05-tasks-light.webp",
              label: "Tasks · 0%",
              topBg: "#E6EED0",
            };
      case "settings":
        return isDark
          ? {
              src: "/playground/07-settings-dark.webp",
              label: "Settings · Dark",
              topBg: "#1E2114",
              darkStatusBar: true,
            }
          : {
              src: "/playground/07-settings-light.webp",
              label: "Settings · Light",
              topBg: "#E6EED0",
            };
      case "notifications":
        return {
          src: "/playground/14-notifications.webp",
          label: "Notifications",
          topBg: "#FFFFFF",
        };
      case "add-event":
        return {
          src: "/playground/15-add-event.webp",
          label: "New Event Form",
          topBg: "#7A7F6E",
          darkStatusBar: true,
        };
      case "add-bill":
        return {
          src: "/playground/16-add-bill.webp",
          label: "Add Recurring Bill",
          topBg: "#7A7F6E",
          darkStatusBar: true,
        };
      case "add-transaction":
        return {
          src: "/playground/03-budget-add.webp",
          label: "Add Transaction",
          topBg: "#7A7F6E",
          darkStatusBar: true,
        };
      case "bill-detail":
        return billPaid
          ? {
              src: "/playground/04-bills-paid.webp",
              label: "Bill · Marked Paid",
              topBg: "#FFFFFF",
            }
          : {
              src: "/playground/04-bills-detail.webp",
              label: "Bill · Unpaid",
              topBg: "#FFFFFF",
            };
      case "add-task":
        return {
          src: "/playground/17-add-task.webp",
          label: "New Task Form",
          topBg: "#7A7F6E",
          darkStatusBar: true,
        };
      case "reports":
        return reportsBottom
          ? {
              src: "/playground/06-reports-bottom.webp",
              label: "Reports · Breakdown",
              topBg: "#FFFFFF",
            }
          : {
              src: "/playground/06-reports.webp",
              label: "Reports · Cash Flow",
              topBg: "#FFFFFF",
            };
      case "account":
        return {
          src: "/playground/08-account.webp",
          label: "Account",
          topBg: "#FFFFFF",
        };
      case "appearance":
        return {
          src: "/playground/09-appearance.webp",
          label: "Preferences",
          topBg: "#FFFFFF",
        };
      case "themes":
        if (!isDark) {
          return {
            src: "/playground/10-themes-light.webp",
            label: "Themes · Light",
            topBg: "#7A7F6E",
            darkStatusBar: true,
          };
        }
        return themeAccent === "accent"
          ? {
              src: "/playground/10-themes-accent.webp",
              label: "Themes · Dark Accent",
              topBg: "#1E2114",
              darkStatusBar: true,
            }
          : {
              src: "/playground/10-themes-dark.webp",
              label: "Themes · Dark Penny Olive Green",
              topBg: "#1E2114",
              darkStatusBar: true,
            };
      case "widgets":
        return {
          src: "/playground/11-widgets.webp",
          label: "Widget Studio",
          topBg: "#FFFFFF",
        };
      case "data-backup":
        return {
          src: "/playground/12-data-backup.webp",
          label: "Data & Backup",
          topBg: "#FFFFFF",
        };
      case "language":
        return {
          src: "/playground/18-language.webp",
          label: "Language",
          topBg: "#7A7F6E",
          darkStatusBar: true,
        };
      case "about":
        return {
          src: "/playground/19-about.webp",
          label: "About Penny",
          topBg: "#FFFFFF",
        };
      case "signin":
        return {
          src: "/playground/13-signin.webp",
          label: "Cloud Sync Sign In",
          topBg: "#E6EED0",
        };
    }
  }, [
    appearance,
    billPaid,
    budgetTab,
    calendarView,
    reportsBottom,
    screen,
    taskStep,
    themeAccent,
  ]);

  // Build exact clickable touch hotspots for the active real screen
  const hotspots: PhoneHotspot[] = useMemo(() => {
    // Floating pill bottom navigation bar: Home · Calendar · (+) · Finance · Tasks
    const handleSmartAdd = () => {
      if (screen === "calendar") {
        openModal("add-event", "Smart + opened New Event form");
      } else if (screen === "tasks") {
        openModal("add-task", "Smart + opened New Task form");
      } else if (screen === "budget") {
        if (budgetTab === "bills") {
          openModal("add-bill", "Smart + opened Add Recurring Bill form");
        } else {
          openModal("add-transaction", "Smart + opened Add Transaction form");
        }
      } else {
        openModal("quick-add", "Opened Quick Add shortcut menu");
      }
    };

    const bottomNavTabs: PhoneHotspot[] = [
      {
        id: "tab-home",
        left: 3,
        top: 89.5,
        width: 18,
        height: 9,
        label: "Home Tab",
        onClick: () => navigateTab("home", "Switched to Home tab"),
      },
      {
        id: "tab-calendar",
        left: 21,
        top: 89.5,
        width: 18,
        height: 9,
        label: "Calendar Tab",
        onClick: () => navigateTab("calendar", "Switched to Calendar tab"),
      },
      {
        id: "tab-smart-add",
        left: 41,
        top: 89,
        width: 18,
        height: 9.5,
        label: "Smart + Quick Add",
        onClick: handleSmartAdd,
      },
      {
        id: "tab-budget",
        left: 61,
        top: 89.5,
        width: 18,
        height: 9,
        label: "Finance Tab",
        onClick: () => navigateTab("budget", "Switched to Finance tab"),
      },
      {
        id: "tab-tasks",
        left: 79,
        top: 89.5,
        width: 18,
        height: 9,
        label: "Tasks Tab",
        onClick: () => navigateTab("tasks", "Switched to Tasks tab"),
      },
    ];

    switch (screen) {
      case "onboarding":
        return [
          {
            id: "get-started",
            left: 8,
            top: 86,
            width: 84,
            height: 9,
            label: "Get Started → Home",
            onClick: () =>
              navigateTab("home", "Entered Home Dashboard from Onboarding"),
          },
        ];

      case "home":
        return [
          {
            id: "home-bell",
            left: 74,
            top: 1,
            width: 12,
            height: 7.5,
            label: "Notifications",
            onClick: () =>
              openModal("notifications", "Opened Notifications modal"),
          },
          {
            id: "home-settings-gear",
            left: 86,
            top: 1,
            width: 12,
            height: 7.5,
            label: "Settings ⚙️",
            onClick: () =>
              openModal("settings", "Opened Settings from top-right gear"),
          },
          {
            id: "home-networth-card",
            left: 4,
            top: 8,
            width: 92,
            height: 12,
            label: "Total Net Worth → Finance (Savings)",
            onClick: () => {
              setBudgetTab("savings");
              navigateTab("budget", "Opened Finance → Savings & Accounts");
            },
          },
          {
            id: "home-view-more-accounts",
            left: 68,
            top: 21,
            width: 28,
            height: 4.5,
            label: "View more → Finance (Savings)",
            onClick: () => {
              setBudgetTab("savings");
              navigateTab("budget", "Opened Finance → Savings & Accounts");
            },
          },
          {
            id: "home-account-cards",
            left: 4,
            top: 25.5,
            width: 92,
            height: 30,
            label: "My Accounts → Account Detail",
            onClick: () =>
              openModal("account-detail", "Opened Account Detail from Home"),
          },
          {
            id: "home-budget-card",
            left: 4,
            top: 57,
            width: 92,
            height: 14,
            label: "Monthly Budget → Finance (Transactions)",
            onClick: () => {
              setBudgetTab("transactions");
              navigateTab("budget", "Opened Finance → Transactions from Home");
            },
          },
          {
            id: "home-summary-rows",
            left: 4,
            top: 72.5,
            width: 92,
            height: 16,
            label: "Upcoming Payments · Schedule · Tasks",
            onClick: () => {
              setBudgetTab("bills");
              navigateTab("budget", "Opened Finance → Bills");
            },
          },
          ...bottomNavTabs,
        ];

      case "quick-add":
        return [
          {
            id: "qa-backdrop",
            left: 0,
            top: 0,
            width: 100,
            height: 60,
            label: "Dismiss Quick Add",
            onClick: () => goBack("Closed Quick Add menu"),
          },
          {
            id: "qa-expense",
            left: 8,
            top: 67,
            width: 21,
            height: 11,
            label: "Expense",
            onClick: () => openModal("add-transaction", "Opened Add Expense form"),
          },
          {
            id: "qa-income",
            left: 29,
            top: 67,
            width: 21,
            height: 11,
            label: "Income",
            onClick: () => openModal("add-transaction", "Opened Add Income form"),
          },
          {
            id: "qa-bill",
            left: 8,
            top: 78,
            width: 21,
            height: 11,
            label: "Bill",
            onClick: () => openModal("add-bill", "Opened Add Bill form"),
          },
          {
            id: "qa-event",
            left: 29,
            top: 78,
            width: 21,
            height: 11,
            label: "Event",
            onClick: () => openModal("add-event", "Opened New Event form"),
          },
          {
            id: "qa-task",
            left: 50,
            top: 78,
            width: 21,
            height: 11,
            label: "Task",
            onClick: () => openModal("add-task", "Opened New Task form"),
          },
          {
            id: "qa-close-x",
            left: 41,
            top: 89,
            width: 18,
            height: 9.5,
            label: "Close Quick Add (×)",
            onClick: () => goBack("Closed Quick Add menu"),
          },
        ];

      case "calendar":
        return [
          {
            id: "cal-month",
            left: 5,
            top: 7.5,
            width: 45,
            height: 6,
            label: "Month View",
            onClick: () => {
              setCalendarView("month");
              setLastFeedback("Switched Calendar to Month view");
            },
          },
          {
            id: "cal-week",
            left: 50,
            top: 7.5,
            width: 45,
            height: 6,
            label: "Week View",
            onClick: () => {
              setCalendarView("week");
              setLastFeedback("Switched Calendar to Week view");
            },
          },
          {
            id: "cal-add-fab",
            left: 79,
            top: 80,
            width: 16,
            height: 9,
            label: "+ New Event",
            onClick: () =>
              openModal("add-event", "Opened New Event form sheet"),
          },
          ...bottomNavTabs,
        ];

      case "budget": {
        const budgetSpots: PhoneHotspot[] = [
          {
            id: "budget-reports",
            left: 70,
            top: 1,
            width: 26,
            height: 6,
            label: "Reports & Insights",
            onClick: () =>
              openModal("reports", "Opened Reports & Insights modal"),
          },
          {
            id: "budget-seg-savings",
            left: 4,
            top: 7.5,
            width: 31,
            height: 5.5,
            label: "Savings & Accounts",
            onClick: () => {
              setBudgetTab("savings");
              setLastFeedback("Switched Finance to Savings & Accounts");
            },
          },
          {
            id: "budget-seg-bills",
            left: 35,
            top: 7.5,
            width: 30,
            height: 5.5,
            label: "Bills",
            onClick: () => {
              setBudgetTab("bills");
              setLastFeedback("Switched Finance to Bills");
            },
          },
          {
            id: "budget-seg-tx",
            left: 65,
            top: 7.5,
            width: 31,
            height: 5.5,
            label: "Transactions",
            onClick: () => {
              setBudgetTab("transactions");
              setLastFeedback("Switched Finance to Transactions");
            },
          },
        ];

        if (budgetTab === "savings") {
          budgetSpots.push({
            id: "budget-account-rows",
            left: 4,
            top: 38,
            width: 92,
            height: 48,
            label: "Tap Account → Account Detail",
            onClick: () =>
              openModal("account-detail", "Opened Account Detail sheet"),
          });
        } else if (budgetTab === "bills") {
          budgetSpots.push(
            {
              id: "budget-bill-rows",
              left: 4,
              top: 28,
              width: 92,
              height: 50,
              label: "Open Bill Detail",
              onClick: () =>
                openModal("bill-detail", "Opened Bill Detail modal"),
            },
            {
              id: "budget-add-bill-fab",
              left: 79,
              top: 80,
              width: 16,
              height: 9,
              label: "+ Add Recurring Bill",
              onClick: () =>
                openModal("add-bill", "Opened Add Recurring Bill sheet"),
            }
          );
        } else {
          budgetSpots.push(
            {
              id: "budget-action-tiles",
              left: 4,
              top: 44,
              width: 92,
              height: 9,
              label: "Income / Expense / Transfer → Add Transaction",
              onClick: () =>
                openModal("add-transaction", "Opened Add Transaction sheet"),
            },
            {
              id: "budget-toggle-categories",
              left: 4,
              top: 76,
              width: 72,
              height: 12,
              label:
                budgetTab === "categories"
                  ? "Show Transactions List"
                  : "Show Spending by Category",
              onClick: () => {
                const next =
                  budgetTab === "categories" ? "transactions" : "categories";
                setBudgetTab(next);
                setLastFeedback(
                  next === "categories"
                    ? "Showing Spending by Category"
                    : "Showing Transactions list"
                );
              },
            },
            {
              id: "budget-add-fab",
              left: 79,
              top: 80,
              width: 16,
              height: 9,
              label: "+ Add Transaction",
              onClick: () =>
                openModal("add-transaction", "Opened Add Transaction sheet"),
            }
          );
        }

        return [...budgetSpots, ...bottomNavTabs];
      }

      case "account-detail":
        return [
          {
            id: "account-detail-backdrop",
            left: 0,
            top: 0,
            width: 100,
            height: 14,
            label: "Dismiss Account Detail",
            subtle: true,
            onClick: () => goBack("Closed Account Detail"),
          },
          {
            id: "account-detail-close",
            left: 84,
            top: 15.5,
            width: 13,
            height: 6,
            label: "Close Account Detail",
            onClick: () => goBack("Closed Account Detail"),
          },
          {
            id: "account-detail-transfer",
            left: 5,
            top: 41,
            width: 30,
            height: 9,
            label: "Transfer / Log Activity",
            onClick: () =>
              openModal(
                "add-transaction",
                "Opened Add Transaction from Account Detail"
              ),
          },
        ];

      case "bill-detail":
        return [
          {
            id: "bill-edit",
            left: 64,
            top: 1.5,
            width: 10,
            height: 6,
            label: "Edit Recurring Bill",
            onClick: () =>
              openModal("add-bill", "Opened Recurring Bill form sheet"),
          },
          {
            id: "bill-close",
            left: 85,
            top: 1.5,
            width: 12,
            height: 6,
            label: "Close → Finance (Bills)",
            onClick: () => {
              setBudgetTab("bills");
              navigateTab("budget", "Closed Bill Detail → Finance (Bills)");
            },
          },
          {
            id: "bill-toggle-paid",
            left: billPaid ? 64 : 68,
            top: 29,
            width: billPaid ? 29 : 26,
            height: 6.5,
            label: billPaid ? "Mark Unpaid" : "Mark Paid (syncs to Finance)",
            onClick: () => {
              setBillPaid((prev) => {
                const next = !prev;
                setLastFeedback(
                  next
                    ? "Marked bill Paid — synced to Finance"
                    : "Reverted bill to Upcoming (Unpaid)"
                );
                return next;
              });
            },
          },
        ];

      case "tasks":
        return [
          {
            id: "tasks-checkboxes",
            left: 4,
            top: 36,
            width: 92,
            height: 36,
            label:
              taskStep === 0
                ? "Tick 1st Task"
                : taskStep === 1
                  ? "Tick Next Task (25%+)"
                  : "Reset Checklist (0%)",
            onClick: () => {
              setTaskStep((prev) => {
                const next = ((prev + 1) % 3) as 0 | 1 | 2;
                setLastFeedback(
                  next === 1
                    ? "Ticked 1st task — progress updated live"
                    : next === 2
                      ? "Ticked more tasks — 25%+ productivity!"
                      : "Reset Tasks checklist to 0%"
                );
                return next;
              });
            },
          },
          {
            id: "tasks-add-fab",
            left: 79,
            top: 80,
            width: 16,
            height: 9,
            label: "+ New Task",
            onClick: () => openModal("add-task", "Opened New Task form sheet"),
          },
          ...bottomNavTabs,
        ];

      case "settings": {
        const rows: { id: PrototypeScreenId; label: string; top: number; height: number }[] = [
          { id: "account", label: "Account", top: 8.5, height: 11 },
          { id: "themes", label: "Appearance & Color Theme", top: 21, height: 13 },
          { id: "widgets", label: "Widgets", top: 34.5, height: 7 },
          { id: "appearance", label: "Currency & Notifications", top: 43, height: 13.5 },
          { id: "data-backup", label: "Security & Backup", top: 58, height: 13.5 },
          { id: "about", label: "About Penny", top: 73, height: 16 },
        ];
        return [
          {
            id: "settings-back-home",
            left: 4,
            top: 1.5,
            width: 13,
            height: 6.5,
            label: "Back to Home",
            onClick: () => navigateTab("home", "Returned to Home from Settings"),
          },
          ...rows.map((row) => ({
            id: `settings-row-${row.id}`,
            left: 5,
            top: row.top,
            width: 90,
            height: row.height,
            label: `Settings → ${row.label}`,
            onClick: () =>
              openModal(row.id, `Opened Settings → ${row.label}`),
          })),
          ...bottomNavTabs,
        ];
      }

      case "account":
        return [
          {
            id: "account-back",
            left: 4,
            top: 1.5,
            width: 13,
            height: 6.5,
            label: "Back to Settings",
            onClick: () => goBack("Returned to Settings"),
          },
          {
            id: "account-cloud-sync",
            left: 4,
            top: 30.5,
            width: 92,
            height: 10,
            label: "Cloud Backup & Sync → Sign In",
            onClick: () => openModal("signin", "Opened Cloud Sync Sign In"),
          },
          {
            id: "account-login-btn",
            left: 4,
            top: 52.5,
            width: 92,
            height: 7,
            label: "Log In or Create Account",
            onClick: () => openModal("signin", "Opened Cloud Sync Sign In"),
          },
        ];

      case "appearance":
        return [
          {
            id: "appearance-back",
            left: 4,
            top: 1.5,
            width: 13,
            height: 6.5,
            label: "Back to Settings",
            onClick: () => goBack("Returned to Settings"),
          },
          {
            id: "appearance-light",
            left: 36,
            top: 14.5,
            width: 28,
            height: 6,
            label: "Set Light Mode",
            onClick: () => {
              onAppearanceChange("light");
              setLastFeedback("Switched app theme to Light mode");
            },
          },
          {
            id: "appearance-dark",
            left: 65,
            top: 14.5,
            width: 27,
            height: 6,
            label: "Set Dark Mode",
            onClick: () => {
              onAppearanceChange("dark");
              setLastFeedback("Switched app theme to Dark mode");
            },
          },
        ];

      case "data-backup":
        return [
          {
            id: "backup-back",
            left: 4,
            top: 1.5,
            width: 13,
            height: 6.5,
            label: "Back to Settings",
            onClick: () => goBack("Returned to Settings"),
          },
          {
            id: "backup-cloud-sync",
            left: 4,
            top: 13,
            width: 92,
            height: 10,
            label: "Cloud Backup & Sync → Sign In",
            onClick: () => openModal("signin", "Opened Cloud Sync Sign In"),
          },
        ];

      case "about":
        return [
          {
            id: "about-back",
            left: 4,
            top: 1.5,
            width: 13,
            height: 6.5,
            label: "Back to Settings",
            onClick: () => goBack("Returned to Settings"),
          },
        ];

      case "widgets":
        return [
          {
            id: "widgets-back",
            left: 4,
            top: 1.5,
            width: 13,
            height: 6.5,
            label: "Close Widget Studio",
            onClick: () => goBack("Closed Widget Studio"),
          },
        ];

      case "reports":
        return [
          {
            id: "reports-back",
            left: 4,
            top: 1.5,
            width: 13,
            height: 6.5,
            label: "Close Reports & Insights",
            onClick: () => goBack("Closed Reports & Insights"),
          },
          {
            id: "reports-scroll",
            left: 4,
            top: 58,
            width: 92,
            height: 38,
            label: reportsBottom
              ? "Scroll Back to Cash Flow Top"
              : "Scroll to Category & Bills Breakdown",
            onClick: () => {
              setReportsBottom((prev) => {
                const next = !prev;
                setLastFeedback(
                  next
                    ? "Scrolled Reports to lower breakdown"
                    : "Scrolled Reports back to Cash Flow top"
                );
                return next;
              });
            },
          },
        ];

      case "notifications":
        return [
          {
            id: "notif-close",
            left: 85,
            top: 1.5,
            width: 12,
            height: 6,
            label: "Close Notifications",
            onClick: () => goBack("Closed Notifications"),
          },
          {
            id: "notif-tuition",
            left: 4,
            top: 11,
            width: 92,
            height: 9,
            label: "Open Bill Detail",
            onClick: () =>
              openModal("bill-detail", "Opened Bill Detail from Notification"),
          },
          {
            id: "notif-class",
            left: 4,
            top: 21,
            width: 92,
            height: 9,
            label: "Open Event in Calendar",
            onClick: () =>
              navigateTab("calendar", "Opened Calendar from Notification"),
          },
        ];

      case "signin":
        return [
          {
            id: "signin-back",
            left: 5,
            top: 3.5,
            width: 13,
            height: 6,
            label: "Back from Sign In",
            onClick: () => goBack("Closed Cloud Sync Sign In"),
          },
        ];

      case "themes":
        return [
          {
            id: "themes-backdrop",
            left: 0,
            top: 0,
            width: 100,
            height: 35,
            label: "Dismiss Themes Sheet",
            subtle: true,
            onClick: () => goBack("Dismissed Themes sheet"),
          },
          {
            id: "themes-close",
            left: 84,
            top: 39,
            width: 13,
            height: 6,
            label: "Close Themes Sheet",
            onClick: () => goBack("Closed Themes sheet"),
          },
          {
            id: "themes-light",
            left: 36,
            top: 51,
            width: 28,
            height: 6.5,
            label: "Light Appearance",
            onClick: () => {
              setThemeAccent("green");
              onAppearanceChange("light");
              setLastFeedback("Applied Light Mode + Penny Olive Green");
            },
          },
          {
            id: "themes-dark",
            left: 66,
            top: 51,
            width: 29,
            height: 6.5,
            label: "Dark Appearance (Penny Olive Green)",
            onClick: () => {
              setThemeAccent("green");
              onAppearanceChange("dark");
              setLastFeedback("Applied Dark Mode + Penny Olive Green");
            },
          },
          {
            id: "themes-penny-olive",
            left: 5,
            top: 62,
            width: 90,
            height: 7,
            label: "Accent: Penny Olive Green",
            onClick: () => {
              setThemeAccent("green");
              setLastFeedback("Selected Penny Olive Green accent");
            },
          },
          {
            id: "themes-accent-alt",
            left: 5,
            top: 75,
            width: 90,
            height: 7.5,
            label: "Accent: Dark Accent Palette",
            onClick: () => {
              setThemeAccent("accent");
              onAppearanceChange("dark");
              setLastFeedback("Applied Dark Mode + Accent palette");
            },
          },
        ];

      case "language":
        return [
          {
            id: "lang-backdrop",
            left: 0,
            top: 0,
            width: 100,
            height: 71,
            label: "Dismiss Language Sheet",
            subtle: true,
            onClick: () => goBack("Dismissed Language sheet"),
          },
          {
            id: "lang-close",
            left: 84,
            top: 74.5,
            width: 13,
            height: 6,
            label: "Close Language Sheet",
            onClick: () => goBack("Closed Language sheet"),
          },
        ];

      case "add-event":
      case "add-bill":
      case "add-transaction":
      case "add-task":
        return [
          {
            id: `${screen}-backdrop`,
            left: 0,
            top: 0,
            width: 100,
            height: 12,
            label: "Dismiss Form Sheet",
            subtle: true,
            onClick: () => goBack(`Dismissed ${meta.title}`),
          },
          {
            id: `${screen}-close`,
            left: 84,
            top: 14,
            width: 13,
            height: 6,
            label: `Close ${meta.title}`,
            onClick: () => goBack(`Closed ${meta.title}`),
          },
        ];
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, budgetTab, billPaid, taskStep, reportsBottom, meta.title]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-8 sm:px-8 lg:py-10">
      <div className="mx-auto grid w-full max-w-6xl items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left / Center: Live Interactive Phone Simulator */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="relative">
            <div className="pointer-events-none absolute -inset-6 rounded-[64px] bg-gradient-to-tr from-[#848F44]/18 via-[#6E7833]/10 to-transparent blur-2xl" />
            <div className="relative">
              <RealPhoneFrame
                capture={capture}
                alt={`Interactive Penny ${meta.title} (${capture.label})`}
                size="prototype"
                priority
                hotspots={hotspots}
                showHotspots={showHotspots}
              />
            </div>
          </div>

          {/* Live feedback caption underneath phone */}
          <div className="mt-4 flex max-w-[350px] items-center gap-2 rounded-full border border-[#D8E3B9] bg-white px-3.5 py-1.5 text-[11.5px] font-medium text-slate-600 shadow-xs">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#6E7833]" />
            <span className="truncate">{lastFeedback}</span>
          </div>
        </div>

        {/* Right: Interactive Controls & Quick Jump Panel */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          {/* Active Screen Card + Core Controls */}
          <div className="rounded-[28px] border border-slate-200/90 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#F2F6E4] px-2.5 py-0.5 text-[11px] font-bold text-[#576026]">
                    {meta.badge}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-slate-500">
                    {capture.label}
                  </span>
                </div>
                <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  {meta.title}
                </h1>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {meta.note}
                </p>
              </div>

              {(meta.isModal || screen === "settings" || history.length > 0) && (
                <button
                  type="button"
                  onClick={() => goBack()}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F172A] transition hover:border-[#6E7833] hover:bg-[#F2F6E4] hover:text-[#576026]"
                >
                  ← Back
                </button>
              )}
            </div>

            {/* Simulator Toggle Controls */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setShowHotspots((v) => !v)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  showHotspots
                    ? "border-[#6E7833] bg-[#F2F6E4] text-[#576026]"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    showHotspots ? "bg-[#6E7833]" : "bg-slate-300"
                  }`}
                />
                Show Touch Hotspots: {showHotspots ? "ON" : "OFF"}
              </button>

              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    onAppearanceChange("light");
                    setThemeAccent("green");
                    setLastFeedback("Switched to Light appearance");
                  }}
                  className={`rounded-lg px-3 py-1.5 transition ${
                    appearance === "light"
                      ? "bg-white text-[#0F172A] shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  ☀ Light
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAppearanceChange("dark");
                    setLastFeedback("Switched to Dark appearance");
                  }}
                  className={`rounded-lg px-3 py-1.5 transition ${
                    appearance === "dark"
                      ? "bg-[#1E2114] text-white shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  ☾ Dark
                </button>
              </div>
            </div>

            {/* Contextual Live State Switcher for Multi-Capture Screens */}
            {screen === "calendar" && (
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-[#FAF9F4] px-3.5 py-2.5">
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Calendar View:
                </span>
                {(["week", "month"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => {
                      setCalendarView(v);
                      setLastFeedback(`Switched Calendar to ${v} view`);
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-bold capitalize transition ${
                      calendarView === v
                        ? "bg-[#6E7833] text-white"
                        : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#576026]"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            )}

            {screen === "budget" && (
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-[#FAF9F4] px-3.5 py-2.5">
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Finance Segment:
                </span>
                {(
                  [
                    { id: "savings", label: "Savings & Accounts" },
                    { id: "transactions", label: "Transactions" },
                    { id: "categories", label: "Categories" },
                    { id: "bills", label: "Bills" },
                  ] as const
                ).map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => {
                      if (seg.id === "savings" && appearance === "dark") {
                        onAppearanceChange("light");
                      }
                      setBudgetTab(seg.id);
                      setLastFeedback(`Switched Finance to ${seg.label}`);
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      budgetTab === seg.id &&
                      !(seg.id === "savings" && appearance === "dark")
                        ? "bg-[#6E7833] text-white"
                        : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#576026]"
                    }`}
                  >
                    {seg.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    openModal("account-detail", "Opened Account Detail sheet")
                  }
                  className="rounded-full border border-[#D8E3B9] bg-[#F2F6E4] px-3 py-1 text-xs font-bold text-[#576026] transition hover:bg-[#E6EED0]"
                >
                  Open Account Detail →
                </button>
              </div>
            )}

            {screen === "bill-detail" && (
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-[#FAF9F4] px-3.5 py-2.5">
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Payment State:
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setBillPaid(false);
                    setLastFeedback("Viewing Unpaid Bill Detail");
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    !billPaid
                      ? "bg-[#6E7833] text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  Unpaid (Mark Paid)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBillPaid(true);
                    setLastFeedback("Marked Paid (synced to Finance)");
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    billPaid
                      ? "bg-[#6E7833] text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  Marked Paid
                </button>
              </div>
            )}

            {screen === "tasks" && (
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-[#FAF9F4] px-3.5 py-2.5">
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Checklist Progress:
                </span>
                {[
                  { step: 0 as const, label: "0% Pending" },
                  { step: 1 as const, label: "1st Ticked" },
                  { step: 2 as const, label: "25%+ Progress" },
                ].map((item) => (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => {
                      setTaskStep(item.step);
                      setLastFeedback(`Tasks state: ${item.label}`);
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      taskStep === item.step
                        ? "bg-[#6E7833] text-white"
                        : "bg-white text-slate-600 ring-1 ring-slate-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {screen === "reports" && (
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-[#FAF9F4] px-3.5 py-2.5">
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Scroll Position:
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setReportsBottom(false);
                    setLastFeedback("Reports top: Cash Flow");
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    !reportsBottom
                      ? "bg-[#6E7833] text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  Top · Cash Flow
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReportsBottom(true);
                    setLastFeedback("Reports bottom: Breakdown");
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    reportsBottom
                      ? "bg-[#6E7833] text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  Bottom · Breakdown
                </button>
              </div>
            )}

            {screen === "themes" && (
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-[#FAF9F4] px-3.5 py-2.5">
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Theme Preview:
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setThemeAccent("green");
                    onAppearanceChange("light");
                    setLastFeedback("Theme: Light (Penny Olive Green)");
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    appearance === "light"
                      ? "bg-[#6E7833] text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setThemeAccent("green");
                    onAppearanceChange("dark");
                    setLastFeedback("Theme: Dark · Penny Olive Green");
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    appearance === "dark" && themeAccent === "green"
                      ? "bg-[#6E7833] text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  Dark · Penny Olive Green
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setThemeAccent("accent");
                    onAppearanceChange("dark");
                    setLastFeedback("Theme: Dark · Accent Palette");
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    appearance === "dark" && themeAccent === "accent"
                      ? "bg-[#444B1B] text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  Dark · Accent
                </button>
              </div>
            )}
          </div>

          {/* 1-Click Quick Jump Panel */}
          <div className="rounded-[28px] border border-slate-200/90 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                Quick Jump · All 37 Real App Captures
              </p>
              <span className="text-[11px] font-semibold text-slate-400">
                1-click screen preview
              </span>
            </div>

            <div className="mt-4 space-y-4">
              {/* Group 1: Core 4 Tabs, Entry & Settings */}
              <div>
                <p className="mb-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Core 4 Tabs, Entry &amp; Settings
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_JUMP_MAIN.map((item) => {
                    const active = screen === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => quickJump(item.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                          active
                            ? "bg-gradient-to-r from-[#848F44] via-[#6E7833] to-[#576026] text-white shadow-xs"
                            : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#D8E3B9] hover:bg-[#F2F6E4] hover:text-[#576026]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Group 2: Modals & Forms */}
              <div>
                <p className="mb-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Modals, Sheets &amp; Forms
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_JUMP_MODALS.map((item) => {
                    const active = screen === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => quickJump(item.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                          active
                            ? "bg-gradient-to-r from-[#848F44] via-[#6E7833] to-[#576026] text-white shadow-xs"
                            : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#D8E3B9] hover:bg-[#F2F6E4] hover:text-[#576026]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Group 3: Settings Sub-Screens */}
              <div>
                <p className="mb-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Settings Sub-Screens
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_JUMP_SETTINGS.map((item) => {
                    const active = screen === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => quickJump(item.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                          active
                            ? "bg-gradient-to-r from-[#848F44] via-[#6E7833] to-[#576026] text-white shadow-xs"
                            : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#D8E3B9] hover:bg-[#F2F6E4] hover:text-[#576026]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
