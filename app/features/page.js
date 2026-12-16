import ButtonLink from "@/components/ButtonLink";
import FeatureTile from "@/components/FeatureTile";
import PageHero from "@/components/PageHero";
import { DOWNLOADS, FEATURES } from "@/lib/site";

export const metadata = {
  title: "Features",
  description:
    "See what you can do with Budgtr: manage multiple accounts, track income and expenses, set monthly budgets, save towards goals, and stay up to date.",
  alternates: {
    canonical: "/features",
  },
};



export default function FeaturesPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Features"
        lead="Just the essentials, made easy to see."
        title="What Budgtr helps you do."
      />

      <section className="section section--tight">
        <div className="container">
          <div className="feature-tiles feature-tiles--wide">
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
