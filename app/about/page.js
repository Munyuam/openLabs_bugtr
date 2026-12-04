import ButtonLink from "@/components/ButtonLink";
import { Icon } from "@/components/Icons";
import { BrandMark } from "@/components/Logo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "About OpenLabs",
  description:
    "Budgtr is an OpenLabs project: a mobile budgeting app built with Expo, React Native, and Supabase. Read the approach, the tech, and the open questions.",
  alternates: {
    canonical: "/about",
  },
};

const PRINCIPLES = [
  {
    icon: "book",
    title: "Document what exists",
    body:
      "The app has useful features and unfinished ones. This site separates the two instead of smoothing them into one story.",
  },
  {
    icon: "code",
    title: "Keep the source visible",
    body:
      "Budgtr is built in public. The repository is the reference for behaviour, setup, and what changed.",
  },
  {
    icon: "shield",
    title: "Respect the data",
    body:
      "Financial records deserve careful security language. The current RLS policies and passkey model are documented as they are, not as they should be.",
  },
];

const FAQS = [
  {
    question: "Who makes Budgtr?",
    answer:
      "Budgtr is an OpenLabs project. The public repository is at github.com/Munyuam/budgtr.",
  },
  {
    question: "Is this website the app?",
    answer:
      "No. This is a Next.js marketing and documentation site. The app is an Expo React Native project that you run separately.",
  },
  {
    question: "Can I download an installer?",
    answer:
      "Not yet. The GitHub releases page is empty, so there is no public APK, IPA, TestFlight, or store listing. You can run the source with Expo.",
  },
  {
    question: "Does Budgtr connect to a bank?",
    answer:
      "No. Transactions, budgets, savings goals, and investments are entered manually. There is no bank sync or automatic import.",
  },
  {
    question: "Why does the site mention limitations?",
    answer:
      "Because the source has real gaps: the analysis screen is a placeholder, offline support is a connection gate, and the current RLS policy is permissive. Hiding those would make the documentation less useful.",
  },
  {
    question: "How do I report a problem?",
    answer:
      "Use the issue tracker on the public repository. Include the screen, the expected result, and what happened instead.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="About OpenLabs"
        lead="Budgtr is a budgeting app built in the open. This page explains the intent, the stack, and the questions worth asking before you use it."
        title="A budgeting app should be legible."
      >
        <div className="about-hero-card">
          <BrandMark size={82} />
          <div>
            <strong>Budgtr</strong>
            <span>by OpenLabs</span>
          </div>
          <p>
            Expo, React Native, and Supabase. Source version{" "}
            {SITE.sourceVersion}.
          </p>
          <ButtonLink
            external
            href={SITE.repo}
            icon="github"
            variant="secondary"
          >
            View on GitHub
          </ButtonLink>
        </div>
      </PageHero>

      <section className="section section--tight">
        <div className="container about-story">
          <div className="about-story__copy">
            <p className="eyebrow">The project</p>
            <h2>Small scope. Clear numbers.</h2>
            <p>
              Budgtr is designed around a monthly rhythm: record income and
              expenses, set category limits, watch savings progress, and review
              the month. The interface labels amounts in MWK and keeps the main
              actions close to the dashboard.
            </p>
            <p>
              The app is not a full accounting system. It is a manual record with
              a narrow set of screens, built as an Expo project over Supabase.
              The public source includes the client, theme, auth flow, and an RLS
              policy script.
            </p>
            <ButtonLink href="/how-it-works" icon="arrowRight">
              See the flow
            </ButtonLink>
          </div>

          <div className="about-story__facts">
            <div>
              <span className="about-story__label">Product</span>
              <strong>Budgtr</strong>
              <small>Personal budgeting app</small>
            </div>
            <div>
              <span className="about-story__label">Maker</span>
              <strong>OpenLabs</strong>
              <small>Public repository project</small>
            </div>
            <div>
              <span className="about-story__label">Stack</span>
              <strong>Expo + Supabase</strong>
              <small>React Native 0.81, Expo SDK 54</small>
            </div>
            <div>
              <span className="about-story__label">Currency</span>
              <strong>MWK</strong>
              <small>Hard-coded in the current UI</small>
            </div>
            <div>
              <span className="about-story__label">Status</span>
              <strong>Source available</strong>
              <small>No public installer yet</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            align="center"
            description="These are the rules this site follows when describing the app."
            eyebrow="Approach"
            title="How we talk about Budgtr."
          />

          <div className="principles">
            {PRINCIPLES.map((principle) => (
              <article className="principle" key={principle.title}>
                <span className="principle__icon">
                  <Icon name={principle.icon} size={24} />
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-stack">
          <div>
            <SectionHeading
              description="The app is a client over a hosted database. There is no proprietary backend hidden from the repository."
              eyebrow="Built with"
              title="A familiar mobile stack."
            />
            <ul className="stack-list">
              <li>
                <Icon name="android" size={22} />
                <span>
                  <strong>Expo and React Native</strong>
                  <small>One codebase for Android and iOS.</small>
                </span>
              </li>
              <li>
                <Icon name="database" size={22} />
                <span>
                  <strong>Supabase</strong>
                  <small>Postgres tables, RLS policies, and the anon client.</small>
                </span>
              </li>
              <li>
                <Icon name="lock" size={22} />
                <span>
                  <strong>Custom passkey</strong>
                  <small>Salted SHA-256 over a 4-digit PIN.</small>
                </span>
              </li>
              <li>
                <Icon name="layers" size={22} />
                <span>
                  <strong>Expo Router</strong>
                  <small>File-based screens and a tab layout.</small>
                </span>
              </li>
            </ul>
          </div>

          <aside className="about-note">
            <p className="eyebrow">Open question</p>
            <h2>What should a trustworthy budget app prove?</h2>
            <p>
              Strong authentication, ownership policies, export, and recovery
              are part of financial trust. The current source is a starting
              point, not a finished answer.
            </p>
            <ButtonLink href="/docs/data-and-security" icon="arrowRight" variant="secondary">
              Read the security notes
            </ButtonLink>
          </aside>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            align="center"
            description="The short answers to the questions this site gets asked most."
            eyebrow="FAQ"
            title="Questions, answered plainly."
          />

          <div className="faq-list">
            {FAQS.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>
                  {faq.question}
                  <Icon name="plus" size={18} />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-cta">
          <div>
            <p className="eyebrow">Keep going</p>
            <h2>Read the source or the docs.</h2>
            <p>
              The repository is the authority on behaviour. The documentation
              explains how to run it, what works, and what still needs care.
            </p>
          </div>
          <div className="button-row">
            <ButtonLink
              external
              href={SITE.repo}
              icon="github"
              size="lg"
              variant="secondary"
            >
              GitHub repository
            </ButtonLink>
            <ButtonLink href="/docs" icon="book" size="lg">
              Documentation
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
