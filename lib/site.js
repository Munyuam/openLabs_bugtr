export const SITE = {
  product: "Budgtr",
  title: "Budgtr",
  description:
    "Budgtr is a personal budgeting app for recording income and expenses, planning monthly budgets, and tracking savings goals in MWK.",
};

export const DOWNLOADS = {
  android: {
    url: "https://release-assets.githubusercontent.com/github-production-release-asset/1483995029/4bd6ae0b-476a-4950-a670-a6304f5c7fd6?sp=r&sv=2018-11-09&sr=b&spr=https&se=2026-12-07T14%3A34%3A16Z&rscd=attachment%3B+filename%3Dbudgtr_app_V1.0.1.apk&rsct=application%2Fvnd.android.package-archive&skoid=96c2d410-5711-43a1-aedd-ab1947aa7ab0&sktid=398a6654-997b-47e9-b12b-9515b896b4de&skt=2026-12-07T13%3A33%3A35Z&ske=2026-12-07T14%3A34%3A16Z&sks=b&skv=2018-11-09&sig=vaXI8Oi1cb66ejL3vALpQ%2FtdDAy8qmnzitBZk7l5mko%3D&jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmVsZWFzZS1hc3NldHMuZ2l0aHVidXNlcmNvbnRlbnQuY29tIiwia2V5Ijoia2V5MSIsImV4cCI6MTc5NjY1MzA0MiwibmJmIjoxNzk2NjUxMjQyLCJwYXRoIjoicmVsZWFzZWFzc2V0cHJvZHVjdGlvbi5ibG9iLmNvcmUud2luZG93cy5uZXQifQ.ZWc9D473A_ePVNvL9NZSya4QT0VAwK0DKL6KVdHufUU&response-content-disposition=attachment%3B%20filename%3Dbudgtr_app_V1.0.1.apk&response-content-type=application%2Fvnd.android.package-archive",
    releaseUrl: "https://github.com/Munyuam/openLabs_bugtr/releases/tag/V1.x.x",
    version: "v1.0.1",
  },
};

export const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/download", label: "Download" },
];

export const FOOTER_LINKS = {
  product: [
    { href: "/features", label: "Features" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/download", label: "Download" },
  ],
};

export const FEATURES = [
  {
    id: "dashboard",
    icon: "wallet",
    title: "One balance view",
    description:
      "See your total balance, income, expenses, and five most recent transactions when you open the app.",
    status: "Available",
  },
  {
    id: "transactions",
    icon: "receipt",
    title: "Income and expenses",
    description:
      "Record money in and money out with a category, optional note, and an MWK amount.",
    status: "Available",
  },
  {
    id: "budgets",
    icon: "pie",
    title: "Monthly budgets",
    description:
      "Set a monthly limit for each expense category and see how much room is left as the month goes on.",
    status: "Available",
  },
  {
    id: "savings",
    icon: "target",
    title: "Savings goals",
    description:
      "Create a goal, set a target amount and date, then update the amount saved as you go.",
    status: "Available",
  },
  {
    id: "investments",
    icon: "trend",
    title: "Investments",
    description:
      "Keep a simple record of investments by name, type, amount, and date alongside your goals.",
    status: "Available",
  },
  {
    id: "profile",
    icon: "shield",
    title: "Account and passkey",
    description:
      "Use a username and a 4-digit passkey, then update your details or change the passkey from your profile.",
    status: "Available",
  },
  {
    id: "offline",
    icon: "cloud",
    title: "Connection check",
    description:
      "If the connection drops, Budgtr shows a clear retry screen instead of failing silently.",
    status: "Available",
  },
  {
    id: "analysis",
    icon: "chart",
    title: "Monthly review",
    description:
      "Check your monthly totals and see how your spending and savings are going.",
    status: "Available",
  },
];

export const WORKFLOW = [
  {
    number: "01",
    icon: "user",
    title: "Set up your account",
    description:
      "Choose a username and a 4-digit passkey. Budgtr keeps you signed in on your device.",
  },
  {
    number: "02",
    icon: "plus",
    title: "Add income and expenses",
    description:
      "Record each amount with a category and an optional note. Transactions are grouped by date.",
  },
  {
    number: "03",
    icon: "pie",
    title: "Set category budgets",
    description:
      "Give each expense category a monthly limit. Budgtr compares it with this month's spending.",
  },
  {
    number: "04",
    icon: "chart",
    title: "Review the month",
    description:
      "Check the budget, recent activity, savings progress, and the totals that are available today.",
  },
];

export const PLATFORMS = [
  {
    id: "android",
    icon: "android",
    name: "Android",
    status: "Available",
    detail:
      "Download the Budgtr APK for Android and install it on your phone.",
    actionLabel: "Download APK",
    href: DOWNLOADS.android.url,
    secondaryLabel: "View release on GitHub",
    secondaryHref: DOWNLOADS.android.releaseUrl,
  },
];

export const LIMITATIONS = [
  "Budgtr needs an internet connection to load and save your records.",
  "Transactions are grouped by month for easy review.",
  "Amounts in the app are shown in MWK.",
];
