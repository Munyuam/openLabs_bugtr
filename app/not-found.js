import ButtonLink from "@/components/ButtonLink";
import { Icon } from "@/components/Icons";
import { BrandMark } from "@/components/Logo";

export const metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <BrandMark size={72} />
        <p className="eyebrow">404</p>
        <h1>That page went off budget.</h1>
        <p>
          The link is broken or the page moved. Start from the home page, or open
          the docs if you were looking for setup details.
        </p>
        <div className="button-row">
          <ButtonLink href="/" icon="home" size="lg">
            Back home
          </ButtonLink>
          <ButtonLink href="/docs" icon="book" size="lg" variant="secondary">
            Documentation
          </ButtonLink>
        </div>
        <span className="not-found__hint">
          <Icon name="info" size={16} />
          Looking for the app? Use the download page for the current status.
        </span>
      </div>
    </section>
  );
}
