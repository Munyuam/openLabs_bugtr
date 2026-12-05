import ButtonLink from "@/components/ButtonLink";
import FeatureCard from "@/components/FeatureCard";
import { Icon } from "@/components/Icons";
import {
  BudgetPhone,
  DashboardPhone,
  SavingsPhone,
} from "@/components/Mockups";
import SectionHeading from "@/components/SectionHeading";
import { DOWNLOADS, FEATURES, WORKFLOW } from "@/lib/site";

export const metadata = {
  title: "Personal budgeting, made clear",
  description:
    "Budgtr helps you record income and expenses, set monthly budgets, and track savings goals in MWK.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1>
              Know where your <span className="marker">money</span> goes.
            </h1>
            <p className="hero__lead">
              Budgtr is a mobile-first app for recording income and expenses,
              setting monthly category budgets, and keeping savings goals and
              investments in one place.
            </p>
            <div className="button-row">
              <ButtonLink href={DOWNLOADS.android.url} icon="download" size="lg" external>
                Download Budgtr
              </ButtonLink>
              <ButtonLink
                href="/how-it-works"
                icon="arrowRight"
                size="lg"
                variant="secondary"
              >
                See how it works
              </ButtonLink>
            </div>

            <ul className="hero__facts">
              <li>
                <Icon name="checkCircle" size={18} />
                Amounts in MWK
              </li>
              <li>
                <Icon name="checkCircle" size={18} />
                Android available now
              </li>
              <li>
                <Icon name="checkCircle" size={18} />
                Simple monthly budgeting
              </li>
            </ul>
          </div>

          <div className="hero__art">
            <div className="hero__frame">
              <div className="hero__phone">
                <DashboardPhone />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="fact-strip" aria-label="Budgtr at a glance">
        <div className="container fact-strip__inner">
          <span>
            <Icon name="wallet" size={20} />
            One balance view
          </span>
          <span>
            <Icon name="receipt" size={20} />
            Income and expenses
          </span>
          <span>
            <Icon name="pie" size={20} />
            Monthly budgets
          </span>
          <span>
            <Icon name="target" size={20} />
            Savings goals
          </span>
          <span>
            <Icon name="trend" size={20} />
            Investments
          </span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            description="Four small actions keep the month understandable. Budgtr keeps the numbers together so the review is not a surprise."
            eyebrow="The monthly loop"
            title="Record. Plan. Review."
          />

          <ol className="workflow">
            {WORKFLOW.map((step) => (
              <li className="workflow__step" key={step.number}>
                <span className="workflow__number">{step.number}</span>
                <span className="workflow__icon">
                  <Icon name={step.icon} size={24} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              description="See what you can do with Budgtr."
              eyebrow="What is inside"
              title="Simple tools for everyday money."
            />
            <ButtonLink href="/features" icon="arrowRight" variant="secondary">
              See all features
            </ButtonLink>
          </div>

          <div className="feature-grid">
            {FEATURES.slice(0, 6).map((feature) => (
              <FeatureCard
                description={feature.description}
                href={`/features#${feature.id}`}
                icon={feature.icon}
                key={feature.id}
                title={feature.title}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container spotlight">
          <div className="spotlight__copy">
            <p className="eyebrow">Budgets</p>
            <h2>A budget that shows its work.</h2>
            <p>
              Set a monthly limit for each expense category. Budgtr compares the
              limit with this month&apos;s expenses and shows how much room is
              left.
            </p>
            <ul className="check-list">
              <li>
                <Icon name="check" size={17} />
                Category limits in MWK
              </li>
              <li>
                <Icon name="check" size={17} />
                Spent totals from this month&apos;s expense entries
              </li>
              <li>
                <Icon name="check" size={17} />
                A warning at 80% and an exceeded state at 100%
              </li>
              <li>
                <Icon name="check" size={17} />
                Active and inactive budget toggles
              </li>
            </ul>
            <ButtonLink href="/features" icon="arrowRight">
              See all features
            </ButtonLink>
          </div>

          <div className="spotlight__visual spotlight__visual--warm">
            <BudgetPhone />
          </div>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container spotlight spotlight--reverse">
          <div className="spotlight__visual spotlight__visual--deep">
            <SavingsPhone />
          </div>

          <div className="spotlight__copy spotlight__copy--light">
            <p className="eyebrow">Savings and investments</p>
            <h2>Progress you can see, not guess.</h2>
            <p>
              Set a target amount and date for each savings goal. Add the amount
              saved and let the progress bar show the distance left. Investments
              sit on the same screen.
            </p>
            <ul className="check-list check-list--light">
              <li>
                <Icon name="check" size={17} />
                Goals with target amounts and dates
              </li>
              <li>
                <Icon name="check" size={17} />
                Progress based on the saved amount you enter
              </li>
              <li>
                <Icon name="check" size={17} />
                Investment records by name, type, amount, and date
              </li>
            </ul>
            <ButtonLink
              href="/how-it-works"
              icon="arrowRight"
              variant="light"
            >
              See how it works
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-note">
          <div className="split-note__panel">
            <span className="split-note__icon">
              <Icon name="chart" size={26} />
            </span>
            <div>
              <p className="eyebrow">Monthly review</p>
              <h2>See how your month is going.</h2>
              <p>
                Review your month from the dashboard, Activity, Budget, and
                Savings screens.
              </p>
              <ButtonLink href="/how-it-works" icon="arrowRight" variant="secondary">
                How it works
              </ButtonLink>
            </div>
          </div>

          <div className="split-note__side">
            <div className="mini-stat">
              <Icon name="calendar" size={20} />
              <span>
                <strong>Monthly totals</strong>
                <small>Income and expenses for the month you choose</small>
              </span>
            </div>
            <div className="mini-stat">
              <Icon name="pie" size={20} />
              <span>
                <strong>Category spend</strong>
                <small>See how each budget is doing</small>
              </span>
            </div>
            <div className="mini-stat">
              <Icon name="target" size={20} />
              <span>
                <strong>Savings progress</strong>
                <small>Track how close you are to each goal</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="download-band">
        <div className="container download-band__inner">
          <div>
            <p className="eyebrow">Get the app</p>
            <h2>Start with Budgtr.</h2>
            <p>Download Budgtr and start tracking your money with confidence.</p>
          </div>
          <div className="download-band__actions">
            <ButtonLink href={DOWNLOADS.android.url} icon="download" size="lg" external>
              Download Budgtr
            </ButtonLink>
            <ButtonLink href="/how-it-works" icon="arrowRight" size="lg" variant="secondary">
              How it works
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
