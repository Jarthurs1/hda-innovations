# HDA Innovations websites

Two independently deployable static websites for HDA Innovations, an independent software and technology company being established in Atlanta, Georgia.

| Site | Folder | Future hostname | Local production preview |
| --- | --- | --- | --- |
| Corporate | `corporate` | `hdainnovations.com` | http://127.0.0.1:4173 |
| Simple Salon | `simplesalon` | `simplesalon.hdainnovations.com` | http://127.0.0.1:4174 |

Development servers use http://127.0.0.1:5173 and http://127.0.0.1:5174.

This phase is local only. Do not purchase domains or deploy AWS infrastructure from these instructions until you choose to.

## Stack

Each site is its own Vite application: React, TypeScript, Tailwind CSS, and Lucide icons. There is no shared package and no backend. AWS Amplify can build each folder on its own.

## Local development

Use Node.js 24.

```bash
cd corporate
npm install
npm run dev
```

```bash
cd simplesalon
npm install
npm run dev
```

From the project root, after dependencies are installed in each folder:

```bash
npm run dev:corporate
npm run dev:salon
npm test
npm run lint
npm run build
```

Preview the production build:

```bash
npm run preview --prefix corporate
npm run preview --prefix simplesalon
```

## Configuration

Public details live in one file per site:

- `corporate/src/config/site.ts`
- `simplesalon/src/config/site.ts`

Change these only when the underlying fact is true:

- `legalEntityName` and `legalEntityPending` after company formation. Do not invent an LLC name.
- `emailConfigured` or `supportEmailConfigured` after the mailbox receives mail. Until then the address is text, not a mailto link.
- `domainLive`, `product.siteLive`, and `corporateSiteLive` after the hostname actually serves the site. Until then planned hostnames are text, so the pages do not link to domains that are not live.
- `smsOperational`, `carrierApprovalObtained`, and `participatingSalonsEnrolled` on the product site. They are false. Turning them on changes public claims and should wait until those claims are true.

Do not add a residential street address to either configuration file.

The corporate site has no inquiry form. A form needs a delivery service, such as Amazon SES, before it can be added. The Simple Salon support section works the same way.

## Simple Salon messaging pages

These routes are the public pages for a future AWS End User Messaging toll-free registration:

- `/sms`
- `/sms-consent`
- `/sms-privacy`
- `/sms-terms`
- `/privacy`
- `/terms`

They describe a planned appointment-message program. They do not send messages, store consent, or claim carrier approval. The consent control is a demonstration: the checkbox starts unchecked, the form has no personal-data fields, and submitting it does not leave the browser.

Before a registration is submitted, confirm every item in the “Confirm before registration” section on `/sms`. That list includes the legal entity, a business address suitable for the carrier application, the toll-free number, production consent storage, final message templates, and a monitored HELP contact.

## Future AWS deployment

Create two separate Amplify apps from this repository. Point one app’s root directory at `corporate` and the other at `simplesalon`. Do not host both sites in a single Amplify app.

Amplify Hosting reads `amplify.yml` in the app directory:

- install: `npm ci`
- build: `npm run build`
- output: `dist`

The newer Amplify application configuration is `amplify.jsonc`, including `spa_fallback` so routes such as `/sms` keep working on refresh. Use the file that matches the Amplify product you create. Do not attach both products to the same directory.

Client-side routes need a rewrite to `index.html`. `amplify.jsonc` sets `spa_fallback` for that. For Amplify Hosting’s rewrite editor, import `amplify-redirects.json`. Use that regex rule rather than a rewrite of every path, so CSS, JavaScript, and the sitemap are still served as files.

When you are ready to publish:

1. Push this project to the git host Amplify will connect to.
2. Create the corporate Amplify app with root `corporate`.
3. Create the Simple Salon Amplify app with root `simplesalon`.
4. Add the SPA rewrite described above.
5. Confirm both default Amplify URLs, including a direct load of `/contact` and `/sms-consent`.
6. Purchase `hdainnovations.com` when you are ready. In Route 53, delegate the domain, then attach `hdainnovations.com` to the corporate app and `simplesalon.hdainnovations.com` to the product app. Amplify requests the certificates.
7. Create `hello@hdainnovations.com` and only then set the email flags in the site configuration.
8. Update `domainLive` and the related flags after the hostnames resolve.
9. Submit SMS registration only after the confirmation list is done and these pages are public on the production hostname.

No domain purchase or deployment is part of the current phase.
