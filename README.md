# Duefinch

A browser-based invoice tracker for freelancers and small teams. Work through sample data or start with a blank workspace. The tracker handles partial payments, one balance per currency, editable reminder drafts, CSV backups, aging reports and personal calendar check-ins.

## Run locally

Use Node.js 24. No third-party runtime packages or API keys are required.

- Run `npm test` to check invoice validation, arithmetic, CSV handling and the calendar endpoint.
- Run `npm start` and visit http://127.0.0.1:4317. Restart after changing source files.
- Run `npm run build` to create dist. Vercel serves this directory and runs api/calendar.js separately. Canonical links use SITE_HOST if set (hostname without scheme), then VERCEL_PROJECT_PRODUCTION_URL.

## Data and limits

The user's browser profile stores invoices unencrypted in local storage. Use a trusted device. Clearing site data removes records. Export a CSV before changing devices. The CSV contains all currencies, including contact details, and excludes workspace settings. Use unique invoice numbers across the workspace. A workspace holds up to 1,000 invoices. There is no currency conversion.

CSV headers are client,id,due,amount,paid,email,currency,last. Only the first four are mandatory. Dates use YYYY-MM-DD. Enter positive amounts without separators and a period for decimals. Export prefixes potentially executable spreadsheet cells with an apostrophe.

The calendar service processes a start date, interval and random identifier. The browser inserts the client and reference locally. These are static calendar entries. Delete future entries after payment. Emails open in an external mail app and must be sent by the user. Free features work without configuration. Pro exports require the hosted checkout and license setup below. There is no background email sender or account sync.

Inter subsets are distributed under the SIL Open Font License in public/inter-license.txt.

## Cloudflare migration

1. Connect this repository to a Worker named duefinch. Use the main branch and deploy with `npx wrangler deploy`. Wrangler runs the static build and generates the Cloudflare headers. Keep SITE_HOST pointed at the current canonical hostname during staging. Use a build environment variable, without the scheme.
2. Check the workers.dev preview, /faq, /net-30-calculator, /overdue-invoice-reminder-email, /api/calendar and /api/pro. Check the production security headers. Keep checkout closed while testing. Configure rate limiting on POST /api/pro before accepting payments.
3. Add the purchased domain as a Workers custom domain, verify TLS, set SITE_HOST to the new canonical hostname and rebuild. Verify sitemap.xml and canonical links. Pick one hostname and redirect alternatives.
4. Browser storage is origin specific. Before retiring the old app, give users time to export CSV records and import them on the new domain. Verify totals in each currency. Keep an old-origin export page available during migration. When ready, replace old app routes with permanent path-preserving redirects. Deleting the Vercel project will remove the vercel.app redirects.
5. Verify the new domain in Google Search Console and submit /sitemap.xml. Inspect the homepage and each tool. Monitor indexing, queries and clicks weekly. Avoid duplicate pages for spelling variants.

## Subscription setup

Use a Lemon Squeezy monthly subscription with license generation enabled and a dedicated variant. The price, renewal, cancellation, receipts and payment methods are managed by the provider. This app checks key validity on demand without device activation. Treat the key as a bearer credential. Shared keys are possible. Do not publish keys or put them in URLs. No merchant API secret is required.

Configure all three runtime variables in a staging environment with a test store first. LS_CHECKOUT_URL is the full https checkout link on your store subdomain ending in /checkout/buy/ and the checkout identifier. LS_STORE_ID and LS_VARIANT_ID are numeric strings. Test a purchase, download a batch in Follow-ups, cancel, and verify denied access after expiry. Review provider requirements, support contact, privacy, cancellation and refund terms before enabling live sales. Leave all variables unset until ready. Use separate live IDs. No cryptocurrency integration is enabled.

## First month of organic acquisition

- Week 1. Check index coverage for the reminder generator, Net 30 calculator, days overdue and partial payments. Record impressions and clicks by country and page.
- Week 2. Share the calculator directly with freelancers and bookkeepers who ask for help, where community rules allow. Ask five users to import a sample sheet and note what they find difficult.
- Week 3. Use genuine questions to improve examples. Publish specific follow-up templates for missed promises or partial payments only if they add value beyond the main generator.
- Week 4. Compare the last 14 days with the first 14. Improve titles for pages with impressions but few clicks. Track completed checkouts in the payment dashboard once enabled. Never put client names, invoice IDs or balances into analytics.
