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
    "Learn how to use Budgtr: create an account, record income and expenses, set budgets, track savings, and review your month.",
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
      "Keep your passkey safe. There is no password reset.",
    ],
    visual: "setup",
  },
  {
    number: "02",
    kicker: "Open",
    title: "Start on the dashboard.",
    body:
      "The dashboard shows your total balance, income and expenses, quick actions, and your five most recent transactions.",
    points: [
      "See your balance at a glance.",
      "Use quick actions to add records.",
      "Check your latest transactions.",
    ],
    visual: "dashboard",
  },
  {
    number: "03",
    kicker: "Record",
    title: "Add income and expenses.",
    body:
      "Enter the amount, choose a category, and add an optional note. Your transaction is saved and appears in Activity.",
    points: [
      "Amounts are shown in MWK.",
      "Choose a category for each entry.",
      "Check the details before saving your entry.",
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
    title: "Track savings and investments.",
    body:
      "Create a savings goal with a target amount and date. You can also keep a simple record of investments.",
    points: [
      "Update the amount you have saved.",
      "See progress towards your goal.",
      "Keep investment records in one place.",
    ],
    visual: "savings",
  },
  {
    number: "06",
    kicker: "Review",
    title: "Review your month.",
    body:
      "Use the dashboard, Activity, Budget, and Savings screens to see how your month is going.",
    points: [
      "Check monthly totals in Activity.",
      "See category spending in Budget.",
      "See your savings progress on the Savings screen.",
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
        lead="A simple monthly routine: record what happens, plan your spending, and review your progress."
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
              <Icon name="plus" size={20} />
              Record
            </span>
            <i />
            <span>
              <Icon name="pie" size={20} />
              Budget
            </span>
            <i />
            <span>
              <Icon name="target" size={20} />
              Save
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
            <Callout title="Review your month anytime" type="note">
              Use the dashboard, Activity, Budget, and Savings screens to see how your month is going.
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
