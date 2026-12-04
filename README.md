# Budgtr by OpenLabs

Marketing, documentation, and download site for [Budgtr](https://github.com/Munyuam/budgtr).

The site is built with Next.js, React, and plain CSS. It does not contain the Budgtr app, does not store financial data, and does not host installers.

## Stack

- Next.js 16.5
- React 19.3
- App Router
- Plain CSS with design tokens
- JavaScript only

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

The site is configured for Vercel. Set `NEXT_PUBLIC_SITE_URL` to the final production URL so canonical URLs, Open Graph metadata, `robots.txt`, and `sitemap.xml` use the right domain.

If `NEXT_PUBLIC_SITE_URL` is not set, the site falls back to Vercel's project URL when available, then to `http://localhost:3000`.

## Routes

- `/`
- `/features`
- `/how-it-works`
- `/download`
- `/about`
- `/docs`
- `/docs/[slug]`
- `/robots.txt`
- `/sitemap.xml`

## Content policy

The source repository is the authority for Budgtr behaviour. The site documents what exists at source version `1.0.0`, including limitations. Do not add installers, store links, testimonials, statistics, or feature claims that are not supported by the repository.

Current limitations covered on the site include:

- No public APK, IPA, TestFlight build, or store listing.
- No bank sync or automatic import.
- The analysis screen is a placeholder.
- Transaction filtering is month-only.
- Offline support is a connection gate, not an offline queue with writes.
- The included RLS policies are permissive because the app uses custom passkey auth.
- The repository tracks `.env`, so local and production credentials should be reviewed carefully.

## Security

This website has no authentication, database, or financial data of its own. It only links to the Budgtr source and documentation.

The Budgtr repository is a separate project. Before using it with real data, review its Supabase policies, rotate any tracked credentials, and replace the permissive RLS policies with ownership checks appropriate for the deployment.

## Design notes

The visual direction follows the Budgtr source palette: warm cream, deep teal, coral, and amber. Brand marks are derived from the app assets in the repository.

The original design references supplied with the project were image and PDF attachments that could not be inspected directly in this environment. The implementation uses the repository theme and documented product behaviour as the source of truth. Revisit the visual details if those references become available.

## Project structure

```text
app/
  about/
  docs/
  download/
  features/
  how-it-works/
  styles/
  globals.css
  layout.js
  page.js
components/
lib/
public/
```
