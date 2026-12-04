export const SITE = {
  product: "Budgtr",
  company: "OpenLabs",
  title: "Budgtr by OpenLabs",
  description:
    "Budgtr is a simple personal budgeting app for recording income and expenses, planning monthly budgets, and tracking savings goals in MWK.",
};

export const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/docs", label: "Guides" },
  { href: "/download", label: "Download" },
  { href: "/about", label: "About" },
];

export const FOOTER_LINKS = {
  product: [
    { href: "/features", label: "Features" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/download", label: "Download" },
  ],
  docs: [
    { href: "/docs/getting-started", label: "Getting started" },
    { href: "/docs/creating-a-budget", label: "Budgets" },
    { href: "/docs/savings-and-investments", label: "Savings" },
    { href: "/docs/faq", label: "FAQ" },
  ],
  company: [
    { href: "/about", label: "About OpenLabs" },
    { href: "/docs", label: "All guides" },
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
    title: "Month-end analysis",
    description:
      "A month-end spending view is in progress. The analysis screen will be updated when it is ready.",
    status: "In progress",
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
    status: "Coming soon",
    detail:
      "Budgtr is being prepared for Android. The official download will appear here when it is ready.",
  },
  {
    id: "ios",
    icon: "apple",
    name: "iOS",
    status: "Coming soon",
    detail:
      "Budgtr is being prepared for iPhone. The official download will appear here when it is ready.",
  },
];

export const LIMITATIONS = [
  "The month-end analysis screen is still in progress.",
  "Transactions can be viewed by month, but cannot be searched or edited yet.",
  "Budgtr needs an internet connection to load and save records.",
  "There is no bank sync, automatic import, or data export yet.",
];
