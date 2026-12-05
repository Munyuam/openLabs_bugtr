import ButtonLink from "@/components/ButtonLink";
import FeatureCard from "@/components/FeatureCard";
import { Icon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { DOWNLOADS, FEATURES } from "@/lib/site";

export const metadata = {
  title: "Features",
  description:
    "See what you can do with Budgtr: track income and expenses, set monthly budgets, save towards goals, and review your progress.",
  alternates: {
    canonical: "/features",
  },
};

const ACCENTS = ["teal", "coral", "amber", "violet", "teal", "coral", "amber", "violet"];

const HIGHLIGHTS = [
  {
    icon: "wallet",
    title: "Dashboard",
    text: "See your balance and recent activity in one place.",
    tone: "teal",
  },
  {
    icon: "pie",
    title: "Budgets",
    text: "Set monthly limits and see how your spending is going.",
    tone: "amber",
  },
  {
    icon: "target",
    title: "Savings",
    text: "Set goals and watch your progress grow over time.",
    tone: "violet",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Features"
        lead="A clear look at what Budgtr can help you do today."
        title="What you can do with Budgtr."
      />

      <section className="section section--tight">
        <div className="container">
          <SectionHeading
            description="Budgtr focuses on the basics of everyday money management."
            eyebrow="Features"
            title="Simple tools for your money."
          />

          <div className="feature-grid feature-grid--wide">
            {FEATURES.map((feature, index) => (
              <FeatureCard
                accent={ACCENTS[index % ACCENTS.length]}
                description={feature.description}
                icon={feature.icon}
                id={feature.id}
                key={feature.id}
                title={feature.title}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            align="center"
            description="A quick look at the parts of Budgtr you will use most."
            eyebrow="A look inside"
            title="Clear, simple money tracking."
          />
          <div className="feature-illustrations">
            {HIGHLIGHTS.map((item) => (
              <article className="feature-illustration" key={item.title}>
                <div className={`feature-illustration__art feature-illustration__art--${item.tone}`}>
                  <span className="feature-illustration__icon">
                    <Icon name={item.icon} size={34} />
                  </span>
                  <div className="feature-illustration__bars" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
                <div className="feature-illustration__caption">
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="download-band">
        <div className="container download-band__inner">
          <div>
            <p className="eyebrow">Get the app</p>
            <h2>Ready to start?</h2>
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
