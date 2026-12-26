export const SITE = {
  product: "Budgtr",
  title: "Budgtr",
  description:
    "Budgtr is a personal budgeting app for recording income and expenses, planning monthly budgets, and tracking savings goals in MWK.",
};

export const DOWNLOADS = {
  android: {
    url: "https://release-assets.githubusercontent.com/github-production-release-asset/1483995029/1fa38d65-f54c-4ade-bdcf-b8293d76f04e?sp=r&sv=2018-11-09&sr=b&spr=https&se=2026-12-26T14%3A17%3A05Z&rscd=attachment%3B+filename%3Dbudgtr_app_V1.0.4.apk&rsct=application%2Fvnd.android.package-archive&skoid=96c2d410-5711-43a1-aedd-ab1947aa7ab0&sktid=398a6654-997b-47e9-b12b-9515b896b4de&skt=2026-12-26T13%3A16%3A07Z&ske=2026-12-26T14%3A17%3A05Z&sks=b&skv=2018-11-09&sig=pKqcxMuMbt4OmreHeeqfqABwnwtzOHwSm61u25AjT68%3D&jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmVsZWFzZS1hc3NldHMuZ2l0aHVidXNlcmNvbnRlbnQuY29tIiwia2V5Ijoia2V5MSIsImV4cCI6MTc5ODI5MzM3MywibmJmIjoxNzk4MjkxNTczLCJwYXRoIjoicmVsZWFzZWFzc2V0cHJvZHVjdGlvbi5ibG9iLmNvcmUud2luZG93cy5uZXQifQ.6-XLHAImZUdD1Ajg-g3k9LlsxZdawfwTxIeZavGQKTc&response-content-disposition=attachment%3B%20filename%3Dbudgtr_app_V1.0.4.apk&response-content-type=application%2Fvnd.android.package-archive",
    releaseUrl: "https://github.com/Munyuam/openLabs_bugtr/releases/tag/V1.x.x",
    version: "v1.0.4",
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
    id: "accounts",
    icon: "wallet",
    title: "Multiple accounts",
    description: "Keep cash, bank, and wallet money separate.",
    scene: "accounts",
  },
  {
    id: "transactions",
    icon: "receipt",
    title: "Track spending",
    description: "Record income and expenses to the right account.",
    scene: "transactions",
  },
  {
    id: "budgets",
    icon: "pie",
    title: "Monthly budgets",
    description: "Set limits and see what’s left to spend.",
    scene: "budgets",
  },
  {
    id: "savings",
    icon: "target",
    title: "Savings goals",
    description: "Save toward a target, step by step.",
    scene: "savings",
  },
  {
    id: "recovery",
    icon: "shield",
    title: "Passkey recovery",
    description: "Forgot your passkey? Recover it by email.",
    scene: "recovery",
  },
  {
    id: "updates",
    icon: "cloud",
    title: "Auto updates",
    description: "Get new improvements right inside the app.",
    scene: "updates",
  },
];

export const WORKFLOW = [
  {
    number: "01",
    icon: "user",
    title: "Set up your account",
    description:
      "Choose a username, email, and a 4-digit passkey. If you forget your passkey, you can recover it with your email.",
  },
  {
    number: "02",
    icon: "wallet",
    title: "Create your accounts",
    description:
      "Add cash, bank, or wallet accounts and pick which one appears on your dashboard.",
  },
  {
    number: "03",
    icon: "plus",
    title: "Record and plan",
    description:
      "Log income and expenses to the right account, then set monthly category budgets to guide spending.",
  },
  {
    number: "04",
    icon: "chart",
    title: "Review progress",
    description:
      "Filter activity by account, track savings goals, and see how your month is going at a glance.",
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
  "Transactions are grouped by month and can be filtered by account.",
  "Amounts in the app are shown in MWK.",
];
