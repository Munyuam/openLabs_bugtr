import ButtonLink from "@/components/ButtonLink";
import FeatureCard from "@/components/FeatureCard";
import { Icon } from "@/components/Icons";
import { BrandMark } from "@/components/Logo";
import {
  BudgetPhone,
  DashboardPhone,
  SavingsPhone,
} from "@/components/Mockups";
import SectionHeading from "@/components/SectionHeading";
import { FEATURES, SITE, WORKFLOW } from "@/lib/site";

export const metadata = {
  title: `Personal budgeting, made clear`,
  description:
    "Meet Budgtr: a mobile-first budgeting app by OpenLabs for recording income and expenses, setting monthly category budgets, and tracking savings goals and investments in MWK.",
  alternates: {
    canonical: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Budgtr",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Android, iOS",
  description: SITE.description,
  author: {
    "@type": "Organization",
    name: "OpenLabs",
  },
  url: SITE.repo,
};

export default function HomePage() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        type="application/ld+json"
      />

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
              <ButtonLink href="/download" icon="download" size="lg">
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
                Android and iOS via Expo
              </li>
              <li>
                <Icon name="checkCircle" size={18} />
                Source on GitHub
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
              description="No fake dashboards. These are the areas that exist in the current Budgtr source, including the ones still in progress."
              eyebrow="What is inside"
              title="Small app. Six useful jobs."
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
                status={feature.status}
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
            <ButtonLink href="/docs/creating-a-budget" icon="arrowRight">
              How budgets work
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
              href="/docs/income-and-expenses"
              icon="arrowRight"
              variant="light"
            >
              Read the usage guide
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
              <p className="eyebrow">In progress</p>
              <h2>A month-end view is being built.</h2>
              <p>
                The current source opens a placeholder in the analysis tab. The
                working month summaries live on the dashboard and transactions
                screens today.
              </p>
              <ButtonLink href="/docs/reports-and-insights" icon="arrowRight" variant="secondary">
                Read the honest status
              </ButtonLink>
            </div>
          </div>

          <div className="split-note__side">
            <div className="mini-stat">
              <Icon name="calendar" size={20} />
              <span>
                <strong>Monthly totals</strong>
                <small>Income and expenses, filtered by month</small>
              </span>
            </div>
            <div className="mini-stat">
              <Icon name="pie" size={20} />
              <span>
                <strong>Category spend</strong>
                <small>Compared with each active budget</small>
              </span>
            </div>
            <div className="mini-stat">
              <Icon name="clock" size={20} />
              <span>
                <strong>Analysis screen</strong>
                <small>Shows the month-end message for now</small>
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
            <p>
              The source is public. Prebuilt installers are not published yet,
              so the download page explains the current options without pretend
              buttons.
            </p>
          </div>
          <div className="download-band__actions">
            <ButtonLink href="/download" icon="download" size="lg">
              Download Budgtr
            </ButtonLink>
            <ButtonLink
              external
              href={SITE.releases}
              icon="external"
              size="lg"
              variant="secondary"
            >
              GitHub releases
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section section--about-strip">
        <div className="container about-strip">
          <div className="about-strip__mark">
            <BrandMark size={72} />
          </div>
          <div>
            <p className="eyebrow">OpenLabs</p>
            <h2>Built in the open by OpenLabs.</h2>
            <p>
              OpenLabs is the creator of Budgtr. The app is built with Expo,
              React Native, and Supabase, and the source lives on GitHub.
            </p>
          </div>
          <ButtonLink href="/about" icon="arrowRight" variant="secondary">
            About OpenLabs
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
