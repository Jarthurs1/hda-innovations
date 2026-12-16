# HDA Innovations websites

Two independently deployable static websites for HDA Innovations, an independent software and technology company being established in Atlanta, Georgia.

| Site | Folder | Future hostname | Local production preview |
| --- | --- | --- | --- |
| Corporate | `corporate` | `hdainnovations.com` | http://127.0.0.1:4173 |
| Simple Salon | `simplesalon` | `simplesalon.hdainnovations.com` | http://127.0.0.1:4174 |

Development servers use http://127.0.0.1:5173 and http://127.0.0.1:5174.

Each site can still be built on its own. The connected Amplify app builds both from the repository root.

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

## Amplify deployment

The connected Amplify app builds from the repository root. `amplify.yml` installs each site with `npm ci`, then `scripts/build-hosting.mjs` publishes the corporate site at `/` and Simple Salon at `/simplesalon/`. The artifact directory is `dist`.

Simple Salon routes rewrite to `/simplesalon/index.html`. Corporate routes rewrite to `/index.html`. Put the Simple Salon rule first. Use a 200 rewrite, and make the corporate rule a regular expression that skips CSS, JavaScript, images, fonts, and the sitemap so those files are served as themselves. A 404 rewrite of every path does not serve these client routes on this app.

`corporate/amplify.yml` and `simplesalon/amplify.yml` remain for a later split, when `simplesalon.hdainnovations.com` gets its own app. Do not add that app until the domain is ready. Each folder still builds independently with `npm run build` and a base path of `/`.

When the domains are ready:

1. Purchase `hdainnovations.com`. In Route 53, delegate the domain, then attach `hdainnovations.com` to this app. Amplify requests the certificate.
2. Create `hello@hdainnovations.com` and only then set the email flags in the site configuration.
3. Update `domainLive` and the related flags after the hostname resolves.
4. Give Simple Salon its own Amplify app at `simplesalon.hdainnovations.com` when that hostname should leave `/simplesalon/`.
5. Submit SMS registration only after the confirmation list is done and these pages are public on the production hostname.
