import ButtonLink from "@/components/ButtonLink";
import FeatureCard from "@/components/FeatureCard";
import { Icon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { FEATURES, SITE } from "@/lib/site";

export const metadata = {
  title: "Features",
  description:
    "See what Budgtr does today: income and expense tracking, monthly category budgets, savings goals, investments, account security, and a month-end analysis placeholder.",
  alternates: {
    canonical: "/features",
  },
};

const ACCENTS = ["teal", "coral", "amber", "violet", "teal", "coral", "amber", "violet"];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Features"
        lead="A clear inventory of the current app: the screens that work, the details that surprise people, and the pieces still in progress."
        title="Useful, not inflated."
      >
        <div className="status-panel">
          <p className="eyebrow">Status key</p>
          <div className="status-panel__row">
            <span className="status-dot status-dot--live">
              <Icon name="checkCircle" size={16} />
              In the app
            </span>
            <p>Built and reachable from the current source.</p>
          </div>
          <div className="status-panel__row">
            <span className="status-dot status-dot--progress">
              <Icon name="clock" size={16} />
              In progress
            </span>
            <p>Present as a screen or placeholder, not finished.</p>
          </div>
          <div className="status-panel__row">
            <span className="status-dot status-dot--none">
              <Icon name="close" size={16} />
              Not present
            </span>
            <p>No implementation in the current source.</p>
          </div>
        </div>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <SectionHeading
            description="Every card below maps to something in the repository. The status label is part of the interface, not an afterthought."
            eyebrow="Current source"
            title="What is inside Budgtr."
          />

          <div className="feature-grid feature-grid--wide">
            {FEATURES.map((feature, index) => (
              <FeatureCard
                accent={ACCENTS[index % ACCENTS.length]}
                description={feature.description}
                href={`/features#${feature.id}`}
                icon={feature.icon}
                id={feature.id}
                key={feature.id}
                status={feature.status}
                title={feature.title}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container feature-reality">
          <div>
            <SectionHeading
              description="The app is deliberately smaller than a full finance suite. These boundaries are part of the product today, not a temporary marketing omission."
              eyebrow="The honest part"
              title="What Budgtr does not do yet."
            />

            {/* <ul className="reality-list">
              {ACCURACY_NOTES.map((note) => (
                <li key={note}>
                  <Icon name="alertCircle" size={20} />
                  <p>{note}</p>
                </li>
              ))}
            </ul> */}
          </div>

          <aside className="reality-card">
            <span className="reality-card__icon">
              <Icon name="database" size={26} />
            </span>
            <p className="eyebrow">Under the hood</p>
            <h2>Supabase tables, not a bank connection.</h2>
            <p>
              Budgtr reads and writes rows in a Supabase project you configure.
              There is no bank sync, open banking, or automatic import. The app
              is a manual record of what you enter.
            </p>
            <ButtonLink href="/docs/database-schema" icon="arrowRight" variant="secondary">
              See the tables
            </ButtonLink>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container feature-compare">
          <SectionHeading
            align="center"
            description="A quick comparison between the app experience and the README language."
            eyebrow="Reality check"
            title="The source wins."
          />

          <div className="compare-grid">
            <div className="compare-card compare-card--muted">
              <p className="eyebrow">README says</p>
              <ul>
                <li>Search and filter transactions</li>
                <li>Visual spending analysis</li>
                <li>Works offline, always</li>
              </ul>
            </div>
            <div className="compare-card compare-card--strong">
              <p className="eyebrow">Source shows</p>
              <ul>
                <li>Month selector only</li>
                <li>Month-end placeholder message</li>
                <li>Connection gate, no offline writes</li>
              </ul>
            </div>
          </div>

          <p className="compare-footnote">
            This website documents the source at version{" "}
            <strong>{SITE.sourceVersion}</strong>. Check the{" "}
            <a href={SITE.repo} rel="noreferrer noopener" target="_blank">
              repository
            </a>{" "}
            for newer behaviour.
          </p>
        </div>
      </section>

      <section className="download-band">
        <div className="container download-band__inner">
          <div>
            <p className="eyebrow">Try the source</p>
            <h2>See the app itself.</h2>
            <p>
              Public installers are not available yet. The download page explains
              the current options and links to the release feed.
            </p>
          </div>
          <div className="download-band__actions">
            <ButtonLink href="/download" icon="download" size="lg">
              Download Budgtr
            </ButtonLink>
            <ButtonLink href="/docs/feature-status" icon="arrowRight" size="lg" variant="secondary">
              Read feature status
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
