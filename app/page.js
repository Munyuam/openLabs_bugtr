import ButtonLink from "@/components/ButtonLink";
import FeatureTile from "@/components/FeatureTile";
import { Icon } from "@/components/Icons";
import {
  BudgetPhone,
  DashboardPhone,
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
              Budgtr is a mobile-first app for tracking income and expenses across
              multiple accounts, planning monthly budgets, and keeping savings
              goals in one place.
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
                Multiple accounts
              </li>
              <li>
                <Icon name="checkCircle" size={18} />
                Passkey recovery
              </li>
              <li>
                <Icon name="checkCircle" size={18} />
                {DOWNLOADS.android.version} for Android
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
            Multiple accounts
          </span>
          <span>
            <Icon name="receipt" size={20} />
            Account-aware activity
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
            <Icon name="shield" size={20} />
            Passkey recovery
          </span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            description="A simple routine keeps your money organized across accounts, budgets, and goals."
            eyebrow="The monthly loop"
            title="Organize. Record. Review."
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
              description="The essentials, made clear."
              eyebrow="What is inside"
              title="Simple tools for everyday money."
            />
            <ButtonLink href="/features" icon="arrowRight" variant="secondary">
              See all features
            </ButtonLink>
          </div>

          <div className="feature-tiles">
            {FEATURES.map((feature) => (
              <FeatureTile
                description={feature.description}
                icon={feature.icon}
                key={feature.id}
                scene={feature.scene}
                title={feature.title}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container spotlight">
          <div className="spotlight__copy">
            <p className="eyebrow">Accounts</p>
            <h2>Every account, clearly separated.</h2>
            <p>
              Keep cash, bank, and wallet money apart so balances make sense.
              Each account has its own history, and you choose which one shows on
              your dashboard.
            </p>
            <ul className="check-list">
              <li>
                <Icon name="check" size={17} />
                Create, rename, archive, and restore accounts
              </li>
              <li>
                <Icon name="check" size={17} />
                See a balance for each account
              </li>
              <li>
                <Icon name="check" size={17} />
                Record income and expenses to the right account
              </li>
              <li>
                <Icon name="check" size={17} />
                Choose the account shown on your dashboard
              </li>
            </ul>
            <ButtonLink href="/features" icon="arrowRight">
              See all features
            </ButtonLink>
          </div>

          <div className="spotlight__visual spotlight__visual--warm">
            <DashboardPhone />
          </div>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container spotlight spotlight--reverse">
          <div className="spotlight__visual spotlight__visual--deep">
            <BudgetPhone />
          </div>

          <div className="spotlight__copy spotlight__copy--light">
            <p className="eyebrow">Budgets and goals</p>
            <h2>Plan spending. Track progress.</h2>
            <p>
              Set monthly category limits and keep savings goals visible, so you
              know what is safe to spend and what you are building toward.
            </p>
            <ul className="check-list check-list--light">
              <li>
                <Icon name="check" size={17} />
                Monthly limits per expense category
              </li>
              <li>
                <Icon name="check" size={17} />
                Clear progress and remaining amounts
              </li>
              <li>
                <Icon name="check" size={17} />
                Savings goals with targets and dates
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
              <Icon name="shield" size={26} />
            </span>
            <div>
              <p className="eyebrow">More control</p>
              <h2>Built for everyday use.</h2>
              <p>
                Recover a forgotten passkey with your email and get future
                improvements through automatic in-app updates.
              </p>
              <ButtonLink href="/how-it-works" icon="arrowRight" variant="secondary">
                How it works
              </ButtonLink>
            </div>
          </div>

          <div className="split-note__side">
            <div className="mini-stat">
              <Icon name="wallet" size={20} />
              <span>
                <strong>Account filters</strong>
                <small>Review activity for one account or all of them</small>
              </span>
            </div>
            <div className="mini-stat">
              <Icon name="shield" size={20} />
              <span>
                <strong>Passkey recovery</strong>
                <small>Reset access using your email when you forget your passkey</small>
              </span>
            </div>
            <div className="mini-stat">
              <Icon name="cloud" size={20} />
              <span>
                <strong>Automatic updates</strong>
                <small>Most future improvements install without a new APK</small>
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
