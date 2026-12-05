import ButtonLink from "@/components/ButtonLink";
import Callout from "@/components/Callout";
import { Icon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { PLATFORMS } from "@/lib/site";

export const metadata = {
  title: "Download",
  description: "Check Budgtr download availability for Android and iPhone.",
  alternates: {
    canonical: "/download",
  },
};

export default function DownloadPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Download"
        lead="Choose your device and get started with Budgtr."
        title="Get Budgtr."
      >
        <div className="download-status-card">
          <div className="download-status-card__head">
            <span className="status-dot status-dot--live">
              <Icon name="checkCircle" size={16} />
              For Android and iPhone
            </span>
          </div>
          <div className="download-status-card__row">
            <span>Android</span>
            <strong>Available</strong>
          </div>
          <div className="download-status-card__row">
            <span>iPhone</span>
            <strong>Available</strong>
          </div>
        </div>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <Callout title="Before you start" type="note">
            When Budgtr is available, download it only from the official option shown on this page.
          </Callout>

          <div className="platform-grid">
            {PLATFORMS.map((platform) => (
              <article className="platform-card" key={platform.id}>
                <div className="platform-card__head">
                  <span className="platform-card__icon">
                    <Icon name={platform.icon} size={26} />
                  </span>
                  <span className="status-dot status-dot--progress">
                    {platform.status}
                  </span>
                </div>
                <h2>{platform.name}</h2>
                <p>{platform.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            description="Learn how Budgtr works and what you can do with it."
            eyebrow="What to do next"
            title="Make the most of Budgtr."
          />
          <div className="button-row">
            <ButtonLink href="/how-it-works" icon="arrowRight">
              How it works
            </ButtonLink>
            <ButtonLink href="/features" icon="arrowRight" variant="secondary">
              See features
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
