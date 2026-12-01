# Samajh AI

Free interactive physics labs for students. This is a fast static site with no dependencies. A small Node script (`build.mjs`) builds every page from one lab data file.

## Requirements

- Node.js 20 or newer. Nothing else: there is no `npm install` step.

## Run locally

```bash
npm run dev          # builds into dist/ and serves it at http://localhost:8080
```

Or run the two steps on their own:

```bash
npm run build        # node build.mjs  -> writes dist/
npm run preview      # node serve.mjs  -> serves dist/ with the same security headers as Netlify
```

The preview server sends the Content-Security-Policy from `netlify.toml`, so any CSP problem shows up in the browser console before you deploy. Run `npm run build` again after you change any file.

## Build

| Setting | Value |
|---|---|
| Build command | `node build.mjs` |
| Publish directory | `dist` |

Both are already set in `netlify.toml`, together with Node 20 and the security headers.

## Deploy to Netlify (step by step)

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. Log in at https://app.netlify.com and click **Add new site → Import an existing project**.
3. Pick your Git provider and the repository.
4. Netlify reads `netlify.toml` and fills in **Build command** `node build.mjs` and **Publish directory** `dist`. Leave them as they are and click **Deploy**.
5. When the deploy finishes, open the `*.netlify.app` URL Netlify gives you.
6. **Contact form:** go to **Site configuration → Forms**, click **Enable form detection**, then redeploy (**Deploys → Trigger deploy → Deploy site**). Submissions then appear under **Forms → contact**. To get them by email, open **Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**.
7. **Custom domain (optional):** open **Domain management → Add a domain** and follow the DNS steps. Netlify sets up HTTPS for it automatically.

Absolute URLs (canonical links, Open Graph tags, sitemap) use Netlify's built-in `URL` variable, which is your site's main address, so they stay correct after you add a domain. To force a specific address, set an environment variable `SITE_URL` (for example `https://samajh.ai`) under **Site configuration → Environment variables**.

Drag-and-drop deploy also works: run `npm run build` and drop the `dist` folder on https://app.netlify.com/drop. Note that the `netlify.toml` headers only apply to deploys from Git or the CLI.

## Project structure

```
build.mjs                  Static build: data + templates -> dist/
serve.mjs                  Local preview server
netlify.toml               Build settings and security headers
src/data/labs.js           Lab catalogue: the single source of truth
src/templates/             HTML templates (layout, pages, lab page, cards)
src/labs/                  One simulation module per live lab (_template.js is the starter)
src/static/                Copied as-is: CSS, JS, images
```

## Add a new lab: the easy way (drop in an HTML file)

1. Put the finished lab, as one self-contained HTML file, in the `experiments/` folder, e.g. `experiments/torque.html`.
2. Add these tags inside its `<head>`:
   ```html
   <title>Torque</title>
   <meta name="description" content="One line for the lab card.">
   <meta name="lab:category" content="Mechanics">
   <meta name="lab:emoji" content="🔧">
   ```
3. Commit. Netlify rebuilds and the lab is live at `/labs/torque/`.

The file name becomes the URL, so use lowercase letters, numbers and dashes only. If it matches a "Coming soon" entry in `src/data/labs.js`, that card turns **Live** by itself; a new name adds a new card. The build adds the Samajh AI top bar, the favicon and the SEO/Open Graph tags. These pages are allowed inline `<script>`/`<style>`, so labs keep working exactly as written. Files starting with `_` are skipped.

## Add a new lab: the module way (matches the site template)

1. **Add one entry** to `src/data/labs.js`:

   ```js
   {
     id: "pendulum",                 // used in the URL: /labs/pendulum/
     title: "Simple Pendulum",
     category: "Mechanics",          // must be one of `categories` at the top of the file
     emoji: "🕰️",
     description: "Change the length and gravity and time the swing.",
     status: "coming-soon",
     content: null,
   }
   ```

   Run the build. The lab now appears on the All Labs page with a **Coming soon** badge and has its own page.

2. **When the simulation is ready:**
   - Copy `src/labs/_template.js` to `src/labs/pendulum.js` and write the simulation. Build controls with `api.slider`, `api.chips`, `api.toggle`, `api.button` and `api.stat`, so the lab automatically matches the design system.
   - In the data entry, set `status: "live"` and fill in `content`: headline, badge, promise, cta, canvasLabel, 4 presets, key points, quiz and assumptions. The format is documented at the top of `labs.js`.
   - Make sure each `presets[].id` is handled by `runPreset(id)` in your module.
   - Run the build. It stops with a clear message if anything is missing.

You never edit the templates or CSS to add a lab. Every lab page uses the same fixed section order: hero, simulation, experiments, live math, key points, quiz, footer line.

## Design

All styling lives in `src/static/assets/css/design.css` ("Playful Lab": cream grid paper, navy ink, orange/yellow/teal accents, 2.5px borders, hard 4px offset shadows, Manrope). Use its tokens and classes; do not add new colours or blurred shadows.

## Security

- CSP is written per page into `dist/_headers` by the build: site pages allow only this site plus Google Fonts and no inline code; drop-in labs in `experiments/` may use inline code but still cannot load other websites.
- `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and HSTS are set in `netlify.toml`.
- No secrets live in the code. The contact form posts to Netlify Forms, with a honeypot field to block spam bots.
