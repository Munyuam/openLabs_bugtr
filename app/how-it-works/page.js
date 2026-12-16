import ButtonLink from "@/components/ButtonLink";
import Callout from "@/components/Callout";
import { Icon } from "@/components/Icons";
import {
  AnalysisPhone,
  AuthPhone,
  BudgetPhone,
  DashboardPhone,
  ExpensePhone,
  OnboardingPhone,
  SavingsPhone,
  TransactionsPhone,
} from "@/components/Mockups";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { DOWNLOADS } from "@/lib/site";

export const metadata = {
  title: "How it works",
  description:
    "Learn how to use Budgtr: set up your account, manage multiple accounts, record income and expenses, set budgets, and review your month.",
  alternates: {
    canonical: "/how-it-works",
  },
};

const STEPS = [
  {
    number: "01",
    kicker: "Set up",
    title: "Create your account.",
    body:
      "After the introduction, enter a username, email, and a 4-digit passkey. Budgtr keeps you signed in on your device.",
    points: [
      "Choose a username and email.",
      "Create a 4-digit passkey.",
      "Forgot your passkey? Recover it using your email.",
    ],
    visual: "setup",
  },
  {
    number: "02",
    kicker: "Organize",
    title: "Add your accounts.",
    body:
      "Create separate accounts for cash, bank, or wallet money. Pick which account you want to see on your dashboard.",
    points: [
      "Keep money separated by account.",
      "See a balance for each account.",
      "Choose the account shown on your dashboard.",
    ],
    visual: "dashboard",
  },
  {
    number: "03",
    kicker: "Record",
    title: "Add income and expenses.",
    body:
      "Enter the amount, choose an account and category, and add an optional note. Your transaction appears in Activity.",
    points: [
      "Record entries against a specific account.",
      "Amounts are shown in MWK.",
      "Filter Activity by account when reviewing.",
    ],
    visual: "record",
  },
  {
    number: "04",
    kicker: "Plan",
    title: "Set a monthly budget.",
    body:
      "Choose an expense category and set a monthly limit. Budgtr compares your spending with that limit.",
    points: [
      "Set one limit per category.",
      "See how much you have left.",
      "Get a warning when you reach 80%.",
    ],
    visual: "budget",
  },
  {
    number: "05",
    kicker: "Save",
    title: "Track savings goals.",
    body:
      "Create a savings goal with a target amount and date, then update the amount saved as you make progress.",
    points: [
      "Set a target amount and date.",
      "Update the amount you have saved.",
      "See progress towards your goal.",
    ],
    visual: "savings",
  },
  {
    number: "06",
    kicker: "Review",
    title: "Review your month.",
    body:
      "Use the dashboard, Activity, Budget, and Savings screens to see how your money is doing across your accounts.",
    points: [
      "Check monthly totals in Activity.",
      "Filter transactions by account.",
      "Get future improvements through in-app updates.",
    ],
    visual: "analysis",
  },
];

function StepVisual({ variant }) {
  if (variant === "setup") {
    return (
      <div className="how-visual how-visual--pair">
        <OnboardingPhone className="phone--small" />
        <AuthPhone className="phone--small phone--offset" />
      </div>
    );
  }

  if (variant === "dashboard") {
    return (
      <div className="how-visual how-visual--warm">
        <DashboardPhone />
      </div>
    );
  }

  if (variant === "record") {
    return (
      <div className="how-visual how-visual--pair">
        <ExpensePhone className="phone--small" />
        <TransactionsPhone className="phone--small phone--offset" />
      </div>
    );
  }

  if (variant === "budget") {
    return (
      <div className="how-visual how-visual--amber">
        <BudgetPhone />
      </div>
    );
  }

  if (variant === "savings") {
    return (
      <div className="how-visual how-visual--violet">
        <SavingsPhone />
      </div>
    );
  }

  return (
    <div className="how-visual how-visual--deep">
      <AnalysisPhone />
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="How it works"
        lead="A simple routine: set up your accounts, record what happens, plan your spending, and review your progress."
        title="How to use Budgtr."
        primary={{
          href: DOWNLOADS.android.url,
          label: "Download Budgtr",
          icon: "download",
          external: true,
        }}
        secondary={{
          href: "/features",
          label: "See features",
          icon: "arrowRight",
        }}
      />

      <section className="section section--tight">
        <div className="container">
          <div className="how-summary">
            <span>
              <Icon name="user" size={20} />
              Set up
            </span>
            <i />
            <span>
              <Icon name="wallet" size={20} />
              Accounts
            </span>
            <i />
            <span>
              <Icon name="plus" size={20} />
              Record
            </span>
            <i />
            <span>
              <Icon name="pie" size={20} />
              Plan
            </span>
            <i />
            <span>
              <Icon name="chart" size={20} />
              Review
            </span>
          </div>

          <div className="how-steps">
            {STEPS.map((step) => (
              <article className="how-step" key={step.number}>
                <div className="how-step__copy">
                  <span className="how-step__number">{step.number}</span>
                  <p className="eyebrow">{step.kicker}</p>
                  <h2>{step.title}</h2>
                  <p>{step.body}</p>
                  <ul className="check-list">
                    {step.points.map((point) => (
                      <li key={point}>
                        <Icon name="check" size={17} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <StepVisual variant={step.visual} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="callout-column">
            <Callout title="You need an internet connection" type="note">
              Budgtr needs an internet connection to load and save your records.
            </Callout>
            <Callout title="Forgot your passkey?" type="tip">
              You can recover access using the email on your account from the sign-in screen.
            </Callout>
          </div>

          <div className="how-cta">
            <div>
              <p className="eyebrow">Ready to start?</p>
              <h2>Check the download page.</h2>
              <p>
                Get the official Android APK from the GitHub release page.
              </p>
            </div>
            <ButtonLink href={DOWNLOADS.android.url} icon="download" size="lg" external>
              Download Budgtr
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
