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

export const metadata = {
  title: "How it works",
  description:
    "Follow a month in Budgtr: create an account, record income and expenses, set category budgets, track savings and investments, and review what is available.",
  alternates: {
    canonical: "/how-it-works",
  },
};

const STEPS = [
  {
    number: "01",
    kicker: "Set up",
    title: "Create a lightweight account.",
    body:
      "Onboarding introduces the app, then account setup asks for a username, email, and a 4-digit passkey. Budgtr keeps the session on the device so you do not sign in every time.",
    points: [
      "Username, email, and a 4-digit passkey.",
      "The passkey is salted and hashed before storage.",
      "No email verification and no password reset flow.",
    ],
    link: { href: "/docs/creating-an-account", label: "Account details" },
    visual: "setup",
  },
  {
    number: "02",
    kicker: "Open",
    title: "Start with the whole picture.",
    body:
      "The dashboard shows a total balance, all-time income and expenses, quick actions, and the five newest transactions. It is a quick read, not a full report.",
    points: [
      "Total balance = all-time income minus all-time expenses.",
      "Quick actions for income, expenses, budget, and savings.",
      "Recent transactions are the five newest entries.",
    ],
    link: { href: "/docs/first-steps", label: "First steps" },
    visual: "dashboard",
  },
  {
    number: "03",
    kicker: "Record",
    title: "Add what happened.",
    body:
      "Income and expense forms ask for the amount, a category, and an optional note. The transaction is saved with the current date and time, then appears in Activity grouped by day.",
    points: [
      "Amounts are labelled in MWK.",
      "Categories come from your Supabase project.",
      "No edit, delete, or backdated entry in the main flow.",
    ],
    link: { href: "/docs/income-and-expenses", label: "Transaction details" },
    visual: "record",
  },
  {
    number: "04",
    kicker: "Plan",
    title: "Give each category a limit.",
    body:
      "Set a monthly budget for an expense category. Budgtr sums this month's expenses in that category and fills the bar against the limit.",
    points: [
      "A warning appears at 80%.",
      "At 100% the budget is marked exceeded.",
      "An inactive budget is treated as fully spent.",
    ],
    link: { href: "/docs/creating-a-budget", label: "Budget details" },
    visual: "budget",
  },
  {
    number: "05",
    kicker: "Save",
    title: "Put goals next to the month.",
    body:
      "Savings goals hold a target amount, a target date, and the amount saved. Investments are a separate record by name, type, amount, and date.",
    points: [
      "Tap a goal to edit the saved amount.",
      "Progress is current amount divided by target.",
      "Investment types are labels, not live valuations.",
    ],
    link: { href: "/docs/savings-goals", label: "Savings details" },
    visual: "savings",
  },
  {
    number: "06",
    kicker: "Review",
    title: "Know what is still in progress.",
    body:
      "The analysis tab is the intended home for a month-end spending breakdown. Today it shows a placeholder message, so the useful review is the dashboard, Activity, and budget screens.",
    points: [
      "The placeholder does not render charts.",
      "Monthly totals are available in Activity.",
      "Category spend is available in Budget.",
    ],
    link: { href: "/docs/reports-and-insights", label: "Reporting status" },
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
        lead="A month in Budgtr is a short loop: record what happened, plan the next limit, and check the progress you can actually see."
        title="The app, step by step."
        primary={{ href: "/download", label: "Download Budgtr", icon: "download" }}
        secondary={{
          href: "/docs/getting-started",
          label: "Read setup guide",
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
                  <ButtonLink
                    href={step.link.href}
                    icon="arrowRight"
                    variant="secondary"
                  >
                    {step.link.label}
                  </ButtonLink>
                </div>
                <StepVisual variant={step.visual} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            align="center"
            description="The loop is intentionally small. Here is what happens between the screens."
            eyebrow="Behind the loop"
            title="Manual input, database storage."
          />

          <div className="loop-grid">
            <div className="loop-card">
              <Icon name="plus" size={22} />
              <h3>You enter the record</h3>
              <p>
                There is no bank sync, receipt scanner, or automatic import. The
                amount and category come from you.
              </p>
            </div>
            <div className="loop-card">
              <Icon name="database" size={22} />
              <h3>Supabase stores it</h3>
              <p>
                Transactions, budgets, goals, and investments are rows in your
                Supabase project, attached to your user id.
              </p>
            </div>
            <div className="loop-card">
              <Icon name="refresh" size={22} />
              <h3>The screens recalculate</h3>
              <p>
                Dashboard, Activity, and Budget query the same records and
                calculate their own totals when the screen loads.
              </p>
            </div>
            <div className="loop-card">
              <Icon name="clock" size={22} />
              <h3>The month rolls on</h3>
              <p>
                Budget spending uses the current calendar month. Activity uses the
                month you select. The analysis view is still a placeholder.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="callout-column">
            <Callout title="The offline claim needs a caveat" type="warning">
              The onboarding slide says Budgtr works offline and stores data on
              the device. The current source uses a connection check and Supabase,
              not an offline queue. Plan on a connection for reads and writes.
            </Callout>
            <Callout title="The month-end analysis is not built yet" type="note">
              The analysis screen shows a wait-until-month-end message. Use the
              dashboard, Activity totals, and budget bars for the current review.
            </Callout>
          </div>

          <div className="how-cta">
            <div>
              <p className="eyebrow">Go deeper</p>
              <h2>Read the guide for the screen you need.</h2>
              <p>
                Setup, transactions, budgets, savings, security, database tables,
                and the current limitations are all documented.
              </p>
            </div>
            <ButtonLink href="/docs" icon="book" size="lg">
              Open documentation
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
