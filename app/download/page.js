import ButtonLink from "@/components/ButtonLink";
import Callout from "@/components/Callout";
import DownloadCount from "@/components/DownloadCount";
import { Icon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { DOWNLOADS, PLATFORMS } from "@/lib/site";

export const metadata = {
  title: "Download",
  description: "Download the latest Budgtr Android APK from the official GitHub release.",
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
        lead="Download the latest Budgtr for Android from the official GitHub release."
        title="Get Budgtr."
      >
        <div className="download-status-card">
          <div className="download-status-card__head">
            <span className="status-dot status-dot--live">
              <Icon name="checkCircle" size={16} />
              Official release
            </span>
            <span className="download-status-card__version">{DOWNLOADS.android.version}</span>
          </div>
          <div className="download-status-card__row">
            <span>Android</span>
            <strong>Available</strong>
          </div>
          <div className="download-status-card__row">
            <span>Downloads</span>
            <strong className="download-status-card__count">
              <DownloadCount />
            </strong>
          </div>
          <a className="text-link" href={DOWNLOADS.android.releaseUrl} rel="noreferrer noopener" target="_blank">
            View release on GitHub
            <Icon name="arrowRight" size={16} />
          </a>
        </div>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <Callout title="What’s new in v1.0.2" type="tip">
            Multiple accounts with their own balances, account filters, passkey recovery by email, a cleaner profile menu, and automatic in-app updates.
          </Callout>
  

          <div className="platform-grid">
            {PLATFORMS.map((platform) => (
              <article className="platform-card" key={platform.id}>
                <div className="platform-card__head">
                  <span className="platform-card__icon">
                    <Icon name={platform.icon} size={26} />
                  </span>
                  <span className={`status-dot ${platform.status === "Available" ? "status-dot--live" : "status-dot--progress"}`}>
                    {platform.status}
                  </span>
                </div>
                <h2>{platform.name}</h2>
                <p>{platform.detail}</p>
                {platform.href ? (
                  <div className="platform-card__actions">
                    <ButtonLink href={platform.href} icon="download" external>
                      {platform.actionLabel}
                    </ButtonLink>
                    {platform.secondaryHref ? (
                      <a
                        className="text-link"
                        href={platform.secondaryHref}
                        rel="noreferrer noopener"
                        target="_blank"
                      >
                        {platform.secondaryLabel}
                        <Icon name="arrowRight" size={16} />
                      </a>
                    ) : null}
                  </div>
                ) : null}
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
