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

The calendar service processes a start date, interval and random identifier. The browser inserts the client and reference locally. These are static calendar entries. Delete future entries after payment. Emails open in an external mail app and must be sent by the user. This release has no billing, background email sender or account sync.

Inter subsets are distributed under the SIL Open Font License in public/inter-license.txt.
