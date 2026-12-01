# Eaglebytes: full website + web app (Node.js)

One Node.js project that contains the complete Eaglebytes website, the project showcase and the admin dashboard.

**Website pages**
- `/` Home: full-screen hero video, what we do, scroll-driven 3D project slider, how it works, "Tell us about your project" form
- `/services` Seven broad service sections with links to 13 static, search-accessible service pages
- `/about` Studio story, values, questions
- `/privacy-policy` Privacy practices and personal-data requests
- `/terms-of-service` Website, account, subscription and project terms
- `/portfolio` Filterable project grid (real projects from the database)
- `/project/<slug>` Project page: images/videos, description, live demo, source-code package enquiries and prompts for existing subscribers
- `/pricing` Source-code packages (enquiry-only), plus `/login`, `/register` and `/account`

**Admin dashboard: `/admin`**
- Stats, projects (create, edit, publish/draft, delete), image and video upload with progress, project link, source code and prompt
- Users and subscriptions (grant or revoke access)
- Enquiries: submissions are saved here when the database is available; if storage fails the form reports that clearly and offers the studio email as an alternative

Local development uses Node's built-in SQLite database and stores uploads in `uploads/`. Render deployment uses Neon PostgreSQL and Neon Object Storage for uploaded media.

## Run it
1. Install **Node.js 22.13+**.
2. Copy `.env.example` to `.env` and set `JWT_SECRET` (run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`), `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
3. `npm start`, then open http://localhost:3000 and http://localhost:3000/admin
4. On first start 6 sample projects are added unless `SEED_DEMO=false` is set.

## Home page slider
The "Featured projects" slider reads published projects from the database every time the page loads:
- **Images or video**: the first image or video you upload for a project is its slider picture.
- **Video loading**: portfolio videos show WebP posters first. Homepage cards load a video only on hover; project pages load their selected video when visible. Sources are retained after first initialization, and only one video plays at a time.
- **Links**: a bundled demo opens from the slide; "Project details" opens the project page. An optional external project URL can also be added in Admin.
- **Control**: in Admin > Projects tick "Show on the home page slider" and set "Slider order" (lower numbers first). Up to 8 projects show. If none are ticked, the latest 7 are used.
- If there are no published projects, the slider shows an honest empty state.

## Live project demos
Static project bundles live in `public/demo/<slug>/` and open at `/demo/<slug>/`. The project API exposes a demo link only when that folder contains an `index.html`. Demo documents receive a restrictive sandbox Content Security Policy: scripts can run for the preview, but the page has an isolated origin and cannot submit forms or connect to external services. Treat imported bundles as untrusted; keep project code and assets inside their own demo folder.

## Make it yours
- **Hero video**: the original `public/media/hero.mp4` is preserved, while the homepage selects a checked-in, hash-named desktop/mobile derivative only when playback is allowed and the hero is visible. The WebP poster is preloaded. Keep derivative names content-hashed so long-lived caching remains safe.
- **Text, services, contact details**: services are in `public/site.js` (`SVC`), the home page text is in `public/index.html`, about text in `public/about.html`. Contact details appear in `public/index.html` and `public/site.js`.
- **Service landing pages**: edit `service-pages.json`, then run `npm run generate:service-pages`. The server adds their canonical routes, JSON-LD and sitemap entries. Review all claims and generated HTML before deployment.
- **Source-code package prices**: ₹1,599 for one website or ₹4,099 for any three; update the package entries in `public/site.js`.
- The subscription payment API and `PRICE_MONTHLY`/`PRICE_YEARLY` settings are retained for existing subscriptions, but new subscriptions are not offered on the website.

## Offline video workflow
- Run `npm run optimize:media -- --input-dir "C:\path\to\source-videos"` with FFmpeg and ffprobe installed. It creates 720p desktop and 480p mobile H.264 MP4s, WebP posters and a manifest under `public/media/optimized/`; it never overwrites source videos.
- The manifest maps existing media filenames to derivatives without changing Neon rows. The admin editor displays original and optimized sizes when a video has a matching manifest entry. Encoding is local/offline, never performed in the Render request path.
- Run `npm run prepare:demo-media` after changing demo bundles. It extracts inline MP4 data from the two legacy demo pages byte-for-byte, creates WebP posters for local demo MP4s and updates their manifest. Demo video sources are deferred until needed.
- Review generated files and run `npm run test:seo` before deployment. Existing Neon objects are not migrated or rewritten by either command.

## Payments (Razorpay)
Add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to `.env`. Payments are verified on the server with a signed check before access is granted. `DEMO_PAYMENTS=true` gives free subscriptions for testing: **never enable it in production**. You can also grant access by hand in Admin > Users.

## Going live
- `render.yaml` configures a free Render web service. Connect the GitHub repository and create the service from the Blueprint.
- Create a Neon PostgreSQL project in a supported Object Storage region, then create an `eaglebytes-media` bucket with `public_read` access. Neon Free currently includes 5 GB of object storage per project; do not upgrade the Neon project if you require a strictly free deployment.
- Configure the Render environment with the Neon `DATABASE_URL`, `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `MEDIA_BUCKET`, `MEDIA_PUBLIC_URL`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD`. Render generates `JWT_SECRET`.
- `MEDIA_PUBLIC_URL` is the Neon public object URL including the bucket name, for example `https://<branch-id>.storage.c-<N>.<region>.aws.neon.tech/eaglebytes-media`. The S3 endpoint and region are shown in Neon Object Storage settings. Keep storage credentials private; only the bucket's public-read objects are exposed.
- To migrate public portfolio data, configure the same Neon and storage variables in a local `.env`, start the app once to create the database schema, then run `npm run migrate:public`. This transfers only published project fields and their referenced media files from `data.db` and `uploads/`. It does not migrate user accounts, subscriptions, enquiries, private source code, or prompts. Do not commit `.env`, `data.db`, or `uploads/`.
- Render's free web service can sleep while idle. Neon Free includes limited database and object-storage quotas; monitor usage and do not upgrade the project if you require a strictly free deployment.
- For local self-hosting, serve behind HTTPS, set `NODE_ENV=production`, and back up `data.db` and `uploads/`.
- Enquiries are stored in the dashboard, not emailed. Check Admin > Enquiries regularly. If database persistence is unavailable, the form does not show success and offers the email contact as a fallback.

## SEO and performance checks
- `npm run test:seo` starts an isolated temporary copy of the app and checks robots/sitemap responses, database-outage behavior, privacy-safe SEO request diagnostics, public and private indexing headers, canonical redirects, project metadata, consent-gated analytics, media-manifest mapping, demo lazy sources, compression, cache validators and video byte ranges. It does not write to the configured production database.
- Consent-gated analytics events are limited to allow-listed interaction labels. They include no form field values and are sent only after optional analytics consent; verify configured GTM triggers and GA4 events separately after deployment.
- `robots.txt` is served by `server.js` from `public/robots.txt`; `sitemap.xml` is generated by `server.js`. Keep both on the application origin and verify they return HTTP 200 after a Render deploy.
- Static routes start independently of PostgreSQL initialization. The sitemap keeps published project paths from the last successful query in the current process; on a cold start with the database unavailable, it lists only checked-in public pages and demos rather than inventing project URLs.
- Public project lists have a checked-in snapshot of published card fields with static demos and verified static video-poster previews where available. When PostgreSQL is unavailable, the project API returns HTTP 503 with an explicit fallback marker; the home and portfolio pages display the saved cards with a notice and link to their available demos. The snapshot contains no source code, prompts, accounts, or enquiries. Refresh it from the local published-project database with `npm run export:public-fallback` when public project details change.
- Render app logs record structured diagnostics for `/`, `/robots.txt` and `/sitemap.xml`: path, method, status, host category, a user-agent hint and Cloudflare Ray ID when present. The application logger omits client IPs, full user-agent strings, cookies, referrers and query parameters; a user-agent hint alone does not verify a crawler.
- Public content pages are indexable. `/admin`, `/account`, `/login` and `/register` remain `noindex`/`no-store`; API responses are marked `noindex`. Do not add authentication to public pages or block their rendering assets in robots rules.
- Configure the optional `INDEXNOW_KEY` Render environment variable to enable the key-file endpoint and project create/update/delete URL notifications. Leave it unset to disable IndexNow.
- `ASSET_INVENTORY.csv` records local public assets, the exact production video-object sizes, and generated desktop/mobile/poster sizes. Production PageSpeed results remain separate from local browser measurements until these changes are approved and deployed.

## Layout
```
server.js                         API, auth, uploads, payments, page routes
public/index.html ... *.html      pages (home, about, services, privacy, terms, portfolio, project, pricing, login, register, account, admin)
public/site.js, home.js, lib.js   shared navigation/footer/page logic, home slider and form, helpers
public/site.css, style.css        website styles, app and admin styles
public/media/hero.mp4             hero video
public/demo/<slug>/               isolated static project demos
data.db, uploads/                 created on first run
```
