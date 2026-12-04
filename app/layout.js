import { IBM_Plex_Mono, Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE.product} by ${SITE.company} — Personal budgeting, made clear`,
    template: `%s — ${SITE.product} by ${SITE.company}`,
  },
  description: SITE.description,
  applicationName: SITE.product,
  authors: [{ name: SITE.company }],
  creator: SITE.company,
  publisher: SITE.company,
  keywords: [
    "Budgtr",
    "OpenLabs",
    "budgeting app",
    "personal finance",
    "expense tracker",
    "savings goals",
    "MWK",
    "monthly budget",
    "savings",
  ],
  openGraph: {
    type: "website",
    siteName: `${SITE.product} by ${SITE.company}`,
    title: `${SITE.product} by ${SITE.company}`,
    description: SITE.description,
    url: siteUrl,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.product} by ${SITE.company}`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBF8F3",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html className={`${inter.variable} ${mono.variable}`} lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
