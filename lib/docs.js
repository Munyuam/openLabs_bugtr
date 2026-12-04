export const DOC_CATEGORIES = [
  {
    id: "getting-started",
    title: "Getting started",
    description: "Create your account and find your way around the app.",
  },
  {
    id: "using-budgtr",
    title: "Using Budgtr",
    description: "Transactions, budgets, savings, investments, and your profile.",
  },
  {
    id: "reference",
    title: "Reference",
    description: "Availability, current limits, and common questions.",
  },
];

export const DOCS = [
  {
    slug: "getting-started",
    title: "Getting started with Budgtr",
    description:
      "A quick overview of what Budgtr does and how to start using it.",
    category: "getting-started",
    readingTime: "3 min read",
    keywords:
      "budgtr introduction overview start account income expenses budget savings goals",
    sections: [
      {
        type: "lead",
        body:
          "Budgtr is a personal budgeting app for MWK amounts. Use it to record income and expenses, set monthly category budgets, and keep savings goals and investments together.",
      },
      {
        type: "text",
        title: "What you can do",
        bullets: [
          "Record income and expenses with a category and optional note.",
          "Set a monthly limit for each expense category.",
          "Create savings goals and update the amount saved.",
          "Keep a simple record of your investments.",
          "Review your balance, recent activity, and monthly totals.",
        ],
      },
      {
        type: "text",
        title: "Before you start",
        paragraphs: [
          "You need an account and an internet connection. Income and expense categories are already available in the app.",
        ],
      },
      {
        type: "callout",
        tone: "note",
        title: "Budgtr does not move money",
        body:
          "It is a manual record of what you enter. It does not connect to a bank, process payments, or move money between accounts.",
      },
    ],
  },
  {
    slug: "creating-an-account",
    title: "Creating an account and signing in",
    description:
      "Set up your username and passkey, then sign in on your device.",
    category: "getting-started",
    readingTime: "3 min read",
    keywords:
      "account sign up sign in login onboarding username email passkey pin sign out",
    sections: [
      {
        type: "text",
        title: "The first launch",
        paragraphs: [
          "Budgtr opens with a short introduction, then asks you to create an account.",
        ],
      },
      {
        type: "steps",
        title: "Create your account",
        items: [
          {
            title: "Choose a username",
            body:
              "Your username is saved in lowercase. It is the name you will use to sign in.",
          },
          {
            title: "Add your email address",
            body:
              "Your email is part of your profile. Budgtr does not send a verification message.",
          },
          {
            title: "Choose a 4-digit passkey",
            body:
              "Enter the same four digits twice. Keep the passkey somewhere safe.",
          },
          {
            title: "Open the app",
            body:
              "After setup, you are signed in and the dashboard opens.",
          },
        ],
      },
      {
        type: "text",
        title: "Signing in again",
        paragraphs: [
          "Enter your username and 4-digit passkey. Budgtr keeps you signed in on the device until you sign out or deactivate the account.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        title: "There is no password reset",
        body:
          "If you forget your passkey, the app cannot send a recovery email. Changing the passkey requires the current one.",
      },
    ],
  },
  {
    slug: "first-steps",
    title: "Your first steps in the app",
    description:
      "A simple order for adding your first records and making the numbers useful.",
    category: "getting-started",
    readingTime: "3 min read",
    keywords:
      "dashboard first transaction quick actions balance recent transactions budget savings",
    sections: [
      {
        type: "text",
        title: "Start on the dashboard",
        paragraphs: [
          "The dashboard shows your total balance, income and expenses, quick actions, and your five most recent transactions.",
        ],
        bullets: [
          "Total balance: all income minus all expenses.",
          "Quick actions: add income, add expense, budget, and savings.",
          "Recent transactions: your five newest entries.",
        ],
      },
      {
        type: "steps",
        title: "A good first session",
        items: [
          {
            title: "Add one income entry",
            body:
              "Open Add Income, enter an MWK amount, choose a category, and save.",
          },
          {
            title: "Add one expense entry",
            body:
              "Open Add Expense, enter the amount, choose a category, and add an optional note.",
          },
          {
            title: "Set one budget",
            body:
              "Open Budget, choose an expense category, and enter a monthly limit.",
          },
          {
            title: "Create one savings goal",
            body:
              "Open Savings and add a goal name, target amount, saved amount, and target date.",
          },
        ],
      },
      {
        type: "callout",
        tone: "note",
        title: "The dashboard and Activity show different periods",
        body:
          "Dashboard totals cover all your records. Activity shows one selected month at a time.",
      },
    ],
  },
  {
    slug: "income-and-expenses",
    title: "Recording income and expenses",
    description:
      "What to enter for each transaction and where your records appear.",
    category: "using-budgtr",
    readingTime: "3 min read",
    keywords:
      "income expense transaction amount category note date activity month salary",
    sections: [
      {
        type: "text",
        title: "What a transaction contains",
        bullets: [
          "An amount in MWK.",
          "A category.",
          "An optional note.",
          "The date and time you save it.",
        ],
      },
      {
        type: "text",
        title: "Where transactions appear",
        paragraphs: [
          "The dashboard shows your five newest transactions. Activity groups your records by date for the month you select and shows monthly income and expense totals.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        title: "Editing is limited",
        body:
          "You cannot edit, delete, or backdate an income or expense entry yet. Check the amount and category before you save.",
      },
    ],
  },
  {
    slug: "creating-a-budget",
    title: "Creating a monthly budget",
    description:
      "Set a category limit and understand the progress and warning states.",
    category: "using-budgtr",
    readingTime: "3 min read",
    keywords:
      "budget monthly category limit spent remaining warning exceeded inactive",
    sections: [
      {
        type: "text",
        title: "Add a budget",
        paragraphs: [
          "Open Budget and tap the add button. Choose an expense category and enter a monthly limit in MWK.",
        ],
      },
      {
        type: "text",
        title: "How the progress works",
        paragraphs: [
          "Budgtr adds this month's expenses in the category and compares the total with your limit.",
        ],
        bullets: [
          "Under 80%: the budget is on track.",
          "At 80%: Budgtr warns that you are running low.",
          "At 100%: the budget is marked as exceeded.",
        ],
      },
      {
        type: "callout",
        tone: "note",
        title: "Check before adding a second budget",
        body:
          "Adding the same category twice creates two separate budgets. Review the list before adding another one.",
      },
    ],
  },
  {
    slug: "savings-and-investments",
    title: "Savings goals and investments",
    description:
      "Track progress towards a goal and keep a simple record of investments.",
    category: "using-budgtr",
    readingTime: "3 min read",
    keywords:
      "savings goal target amount saved progress target date investments shares property",
    sections: [
      {
        type: "text",
        title: "Create a savings goal",
        paragraphs: [
          "Open Savings and add a goal name, target amount, saved amount, and target date. Progress is based on the amount you enter.",
        ],
      },
      {
        type: "text",
        title: "Update your progress",
        paragraphs: [
          "Tap an existing goal to edit the saved amount whenever you put money aside. Budgtr does not move money or update the goal automatically.",
        ],
      },
      {
        type: "text",
        title: "Record an investment",
        paragraphs: [
          "Add an investment name, amount, type, and date. The Savings screen adds your investment amounts to the Invested total.",
        ],
      },
      {
        type: "callout",
        tone: "note",
        title: "These are records, not accounts",
        body:
          "Budgtr does not connect to a bank or calculate investment returns. Treat goals and investments as trackers, not financial accounts.",
      },
    ],
  },
  {
    slug: "monthly-review",
    title: "Reviewing your month",
    description:
      "Use the totals that are available now and know what is still in progress.",
    category: "using-budgtr",
    readingTime: "3 min read",
    keywords:
      "reports review month end totals activity budget savings analysis",
    sections: [
      {
        type: "text",
        title: "What to use today",
        bullets: [
          "Dashboard: balance, all-time income and expenses, and recent activity.",
          "Activity: income and expense totals for the selected month.",
          "Budget: this month's category spending compared with your limits.",
          "Savings: total saved and total invested.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        title: "Month-end analysis is in progress",
        body:
          "The analysis screen does not show charts yet. Use the dashboard, Activity, and Budget screens for your monthly review.",
      },
      {
        type: "text",
        title: "Export is not available yet",
        paragraphs: [
          "You cannot export your records to a spreadsheet or PDF. This guide will be updated when export is added.",
        ],
      },
    ],
  },
  {
    slug: "profile-and-passkey",
    title: "Profile, passkey, and deactivation",
    description:
      "Update your details, change your passkey, or deactivate your account.",
    category: "using-budgtr",
    readingTime: "3 min read",
    keywords:
      "profile username email passkey change sign out deactivate account",
    sections: [
      {
        type: "text",
        title: "Edit your profile",
        paragraphs: [
          "Open Profile from the dashboard menu to change your username or email address.",
        ],
      },
      {
        type: "text",
        title: "Change your passkey",
        paragraphs: [
          "Enter your current 4-digit passkey, then enter a new one twice. The new passkey must be different from the current one.",
        ],
      },
      {
        type: "text",
        title: "Deactivate your account",
        paragraphs: [
          "Deactivation signs you out and marks the account as inactive. It does not delete your records, and you cannot reactivate the account from inside the app.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        title: "Keep your passkey safe",
        body:
          "There is no password reset and no self-service recovery. If you lose the passkey, you cannot sign in again.",
      },
    ],
  },
  {
    slug: "faq",
    title: "Frequently asked questions",
    description:
      "Short answers about availability, cost, offline use, data, and current limits.",
    category: "reference",
    readingTime: "3 min read",
    keywords:
      "faq questions download price free offline bank sync currency mwk export support",
    sections: [
      {
        type: "text",
        title: "Is Budgtr available to download?",
        paragraphs: [
          "Not yet. Android and iOS downloads are still being prepared. The download page will be updated when Budgtr is ready.",
        ],
      },
      {
        type: "text",
        title: "How much will it cost?",
        paragraphs: [
          "Pricing has not been announced.",
        ],
      },
      {
        type: "text",
        title: "Does it work offline?",
        paragraphs: [
          "No. Budgtr needs an internet connection to load and save records.",
        ],
      },
      {
        type: "text",
        title: "Does it connect to my bank?",
        paragraphs: [
          "No. You enter transactions, budgets, goals, and investments yourself. There is no bank sync or automatic import.",
        ],
      },
      {
        type: "text",
        title: "Which currency does it use?",
        paragraphs: [
          "Budgtr currently uses MWK for balances, budgets, savings, and investments.",
        ],
      },
      {
        type: "text",
        title: "Where are my records kept?",
        paragraphs: [
          "Your records are kept with your Budgtr account and appear when you sign in. The app does not connect to your bank.",
        ],
      },
      {
        type: "text",
        title: "Can I export or delete my records?",
        paragraphs: [
          "There is no export option yet. Deactivating your account does not delete your records.",
        ],
      },
      {
        type: "text",
        title: "Is the month-end analysis ready?",
        paragraphs: [
          "Not yet. Use the dashboard, Activity, and Budget screens to review your month for now.",
        ],
      },
    ],
  },
];

export const DOCS_INDEX = DOCS.map((doc) => ({
  slug: doc.slug,
  title: doc.title,
  description: doc.description,
  category: doc.category,
  keywords: doc.keywords,
}));

export function getDoc(slug) {
  return DOCS.find((doc) => doc.slug === slug);
}

export function getDocsByCategory(categoryId) {
  return DOCS.filter((doc) => doc.category === categoryId);
}

export function getCategory(categoryId) {
  return DOC_CATEGORIES.find((category) => category.id === categoryId);
}

export function getAdjacentDocs(slug) {
  const index = DOCS.findIndex((doc) => doc.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? DOCS[index - 1] : null,
    next: index < DOCS.length - 1 ? DOCS[index + 1] : null,
  };
}
