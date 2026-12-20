# Website setup

## Local development

1. Install the project dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Add the verified service values described below.
4. Run `npm run dev` and open the local site. The content studio is at `/studio`.

The site remains usable without property details or service credentials. Missing
hotel information is shown as a placeholder; reservation links are omitted,
and inquiry submission remains disabled until its required services and privacy
policy URL are configured.

## Sanity CMS

Create a Sanity project and dataset, then set `NEXT_PUBLIC_SANITY_PROJECT_ID`
and `NEXT_PUBLIC_SANITY_DATASET`. Public datasets can be read without a token.
For a private dataset, set `SANITY_API_READ_TOKEN`; this token is used only by
server-side content fetching and must not be exposed to browser code.

Sanity Studio at `/studio` uses Sanity's hosted sign-in and project permissions.
Manage staff accounts and roles in the Sanity project or organization settings.
The available roles and scheduled publishing features depend on the Sanity plan.
Published content is queried by the active locale; drafts and missing locale
values are not used as fallback content. Each content entry requires a Japanese,
English, and Simplified Chinese title and description before it can be published.

Room and cuisine entries are rendered in their page catalogs when published for
the active locale; if no matching entries are available, the locale message
files provide the existing fallback content. Entries support optional
localized category labels, specifications, price labels, and price display
text. Include the currency and unit in the price text. Cover images and
alternative text are maintained per language. Cuisine entries can also include
an ordered gallery of additional images; visitors can open each photo in a
larger viewer and move between photos in the same entry.

To add or edit a dish, create or update a `Website content` entry and set its
section to `cuisine`. Add its localized title and description, then optionally
fill in additional information, category label, price, specifications, a cover
image, additional gallery images, and display order. Provide alternative text
for every image in each language. Published entries appear in the cuisine page
for each locale, and the page displays every matching menu entry.

## Reservations and public metadata

Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin. Set each
`NEXT_PUBLIC_RESERVATION_URL_*` value only to the verified external booking
provider URL for that language, or enter those locale-specific URLs in the
Sanity hotel settings. Links must use HTTPS. No internal booking or payment
flow is provided.

Set `NEXT_PUBLIC_PRIVACY_POLICY_URL` to the hotel's published HTTPS privacy
policy before accepting inquiries. Until then, the consent control and form
submission stay disabled.

## Inquiry delivery

Set `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL`, and `INQUIRY_TO_EMAIL` in the
deployment environment. The sender must be verified with the email provider.
Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for distributed
rate limiting. The form applies server-side validation, a honeypot, and a
limit of five submissions per IP address per hour. Inquiry contents are sent
by email and are not written to Sanity or another application database.

## Vercel deployment

Add the same required values to the appropriate Vercel environment scopes.
Keep Resend, Upstash, and Sanity read tokens server-side; never commit real
credentials. Vercel builds and serves the Next.js app, while Sanity and Resend
remain separate hosted services.
