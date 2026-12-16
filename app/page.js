import ButtonLink from "@/components/ButtonLink";
import FeatureTile from "@/components/FeatureTile";
import { Icon } from "@/components/Icons";
import { BudgetPhone, DashboardPhone } from "@/components/Mockups";
import SectionHeading from "@/components/SectionHeading";
import { DOWNLOADS, FEATURES, WORKFLOW } from "@/lib/site";

export const metadata = {
  title: "Personal budgeting, made clear",
  description:
    "Budgtr helps you track spending across accounts, plan monthly budgets, and save toward goals.",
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
              Track spending, plan budgets, and save toward goals — across all your accounts.
            </p>
            <div className="button-row">
              <ButtonLink href={DOWNLOADS.android.url} icon="download" size="lg" external>
                Download Budgtr
              </ButtonLink>
              <ButtonLink href="/how-it-works" icon="arrowRight" size="lg" variant="secondary">
                How it works
              </ButtonLink>
            </div>
            <ul className="hero__facts">
              <li>
                <Icon name="checkCircle" size={18} />
                Android
              </li>
              <li>
                <Icon name="checkCircle" size={18} />
                {DOWNLOADS.android.version}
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

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            description="A simple routine to stay on top of your money."
            eyebrow="How it works"
            title="A simple monthly loop."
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

      <section className="section">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              description="The essentials, made clear."
              eyebrow="Features"
              title="Made for everyday money."
            />
            <ButtonLink href="/features" icon="arrowRight" variant="secondary">
              See all features
            </ButtonLink>
          </div>
          <div className="feature-tiles">
            {FEATURES.slice(0, 3).map((feature) => (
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

      <section className="section section--deep">
        <div className="container spotlight spotlight--reverse">
          <div className="spotlight__visual spotlight__visual--deep">
            <BudgetPhone />
          </div>
          <div className="spotlight__copy spotlight__copy--light">
            <p className="eyebrow">Budgets &amp; goals</p>
            <h2>Plan spending. Track progress.</h2>
            <p>
              Set monthly limits for each category and save toward goals with a clear target.
            </p>
            <ul className="check-list check-list--light">
              <li>
                <Icon name="check" size={17} />
                Monthly limits per category
              </li>
              <li>
                <Icon name="check" size={17} />
                Savings goals with targets and dates
              </li>
              <li>
                <Icon name="check" size={17} />
                See what’s left at a glance
              </li>
            </ul>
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
              <p>Recover a forgotten passkey by email and get improvements through in-app updates.</p>
            </div>
          </div>
          <div className="split-note__side">
            <div className="mini-stat">
              <Icon name="wallet" size={20} />
              <span>
                <strong>Account filters</strong>
                <small>Review activity by account</small>
              </span>
            </div>
            <div className="mini-stat">
              <Icon name="shield" size={20} />
              <span>
                <strong>Passkey recovery</strong>
                <small>Reset access with your email</small>
              </span>
            </div>
            <div className="mini-stat">
              <Icon name="cloud" size={20} />
              <span>
                <strong>Auto updates</strong>
                <small>Get improvements in the app</small>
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
            <p>Download the latest Android release.</p>
          </div>
          <div className="download-band__actions">
            <ButtonLink href={DOWNLOADS.android.url} icon="download" size="lg" external>
              Download Budgtr
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
