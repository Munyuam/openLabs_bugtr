import ButtonLink from "@/components/ButtonLink";
import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";
import { Icon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { PLATFORMS, SITE } from "@/lib/site";

export const metadata = {
  title: "Download",
  description:
    "Budgtr download status: no public APK or App Store build yet. Run the source with Expo, or follow the GitHub releases page.",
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
        lead="The source is public. Prebuilt installers are not. This page shows exactly what is available instead of a button that goes nowhere."
        title="Get Budgtr honestly."
      >
        <div className="download-status-card">
          <div className="download-status-card__head">
            <span className="status-dot status-dot--progress">
              <Icon name="clock" size={16} />
              No public build yet
            </span>
            <span className="download-status-card__version">
              source v{SITE.sourceVersion}
            </span>
          </div>
          <div className="download-status-card__row">
            <span>Android APK</span>
            <strong>Not published</strong>
          </div>
          <div className="download-status-card__row">
            <span>iOS / TestFlight</span>
            <strong>Not published</strong>
          </div>
          <div className="download-status-card__row">
            <span>GitHub releases</span>
            <strong>Empty</strong>
          </div>
          <div className="download-status-card__row">
            <span>Source code</span>
            <strong className="is-green">Available</strong>
          </div>
          <a
            className="text-link"
            href={SITE.releases}
            rel="noreferrer noopener"
            target="_blank"
          >
            Check the release feed
            <Icon name="external" size={16} />
          </a>
        </div>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <Callout title="Read this before downloading anything" type="warning">
            This website does not host Budgtr binaries. There is no APK, IPA, or
            store link on this page. If another site offers one, verify that it
            matches the source repository before installing it.
          </Callout>

          <div className="platform-grid">
            {PLATFORMS.map((platform) => (
              <article className="platform-card" key={platform.id}>
                <div className="platform-card__head">
                  <span className="platform-card__icon">
                    <Icon name={platform.icon} size={26} />
                  </span>
                  <span
                    className={`status-dot ${
                      platform.id === "source"
                        ? "status-dot--live"
                        : "status-dot--progress"
                    }`}
                  >
                    {platform.status}
                  </span>
                </div>
                <h2>{platform.name}</h2>
                <p>{platform.detail}</p>
                {platform.id === "source" ? (
                  <ButtonLink
                    external
                    href={SITE.repo}
                    icon="github"
                    variant="secondary"
                  >
                    Open repository
                  </ButtonLink>
                ) : (
                  <a
                    className="platform-card__link"
                    href={SITE.releases}
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    Follow releases
                    <Icon name="external" size={15} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container build-source">
          <div className="build-source__copy">
            <SectionHeading
              description="The only supported way to run Budgtr today is from the public source. You need your own Supabase project for the data layer."
              eyebrow="Run from source"
              title="From clone to Expo in a few commands."
            />

            <ol className="build-steps">
              <li>
                <span>01</span>
                <div>
                  <h3>Clone the app</h3>
                  <p>Get the public repository and move into the project.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Install dependencies</h3>
                  <p>Use the included lockfile for a reproducible install.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Add Supabase keys</h3>
                  <p>
                    Set your project URL and anon key as Expo public environment
                    variables.
                  </p>
                </div>
              </li>
              <li>
                <span>04</span>
                <div>
                  <h3>Prepare the tables</h3>
                  <p>
                    Create the Budgtr tables and review the RLS policy script
                    before using real data.
                  </p>
                </div>
              </li>
              <li>
                <span>05</span>
                <div>
                  <h3>Start Expo</h3>
                  <p>
                    Open the app with Expo Go, an Android emulator, or an iOS
                    simulator.
                  </p>
                </div>
              </li>
            </ol>

            <ButtonLink href="/docs/installation" icon="arrowRight">
              Full installation guide
            </ButtonLink>
          </div>

          <div className="build-source__code">
            <CodeBlock label="Terminal">
              {`git clone https://github.com/Munyuam/budgtr.git
cd budgtr
npm install
npx expo start`}
            </CodeBlock>

            <div className="requirements-card">
              <h3>You will also need</h3>
              <ul>
                <li>
                  <Icon name="database" size={18} />
                  A Supabase project with the Budgtr tables
                </li>
                <li>
                  <Icon name="key" size={18} />
                  EXPO_PUBLIC_SUPABASE_URL and anon key
                </li>
                <li>
                  <Icon name="code" size={18} />
                  Node.js and Expo tooling
                </li>
              </ul>
              <p>
                The repository includes the client and an RLS script, not a full
                database migration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="release-note">
            <div>
              <p className="eyebrow">Release feed</p>
              <h2>Watch the repository, not this page.</h2>
              <p>
                If a build is published later, the GitHub releases page will be
                the first place it appears. This site links there rather than
                guessing at a release date.
              </p>
            </div>
            <div className="release-note__actions">
              <ButtonLink
                external
                href={SITE.releases}
                icon="external"
                size="lg"
                variant="secondary"
              >
                GitHub releases
              </ButtonLink>
              <ButtonLink href="/docs/release-status" icon="arrowRight" size="lg">
                Release status
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            description="These details are easy to miss in a README, and they matter when you are deciding whether to run the app."
            eyebrow="Before you install"
            title="Know what you are getting."
          />

          {/* <div className="install-notes">
            {ACCURACY_NOTES.map((note, index) => (
              <div className="install-note" key={note}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{note}</p>
              </div>
            ))}
          </div> */}
        </div>
      </section>
    </>
  );
}
