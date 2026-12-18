# Construktion — Nuxt frontend for a decoupled Drupal site
 
A multi-page website for a construction company, built as a **decoupled (headless) Drupal** project.
Drupal 11 is the content backend. This repository is the **Nuxt 4** frontend that renders it through
[Lupus Decoupled Drupal](https://www.drupal.org/project/lupus_decoupled).
 
**Live demo:** https://construktion-frontend.netlify.app/
 
> The Drupal backend lives in a separate, private repository. This repo contains the complete frontend
> plus documentation of the API contract, so you can see how a real-world Lupus Decoupled + Nuxt
> project is put together (design, forms, blog, portfolio, SEO, deployment).
 
## Features
 
- Home, About, Services (list + single), Portfolio (list + single), Team (list + single), Blog (list + single),
  Contact and Request a Quote pages
- Pages composed from editable sections (Drupal Paragraphs) and rendered as Vue components
- Listing pages built from Drupal Views, with pagination
- Drupal Webforms rendered in the frontend (service enquiry, contact, request a quote), with inline confirmation
  and honeypot spam protection
- SEO metadata (title, canonical, Open Graph) coming from the Drupal Metatag module
- Responsive layout built from design tokens (CSS variables) and a small set of utility classes
- Deployed on Netlify
 
## Tech stack
 
| Area | Technology |
|---|---|
| Frontend | Nuxt 4, Vue 3, TypeScript |
| Drupal connector | [`nuxtjs-drupal-ce`](https://github.com/drunomics/nuxtjs-drupal-ce) |
| Backend (private repo) | Drupal 11 + Lupus Decoupled, hosted on Pantheon |
| Icons | `@nuxt/icon` (Iconify) |
| Carousels | `nuxt-swiper` |
| Lint | `@nuxt/eslint` |
| Hosting | Netlify |
| Font | Mona Sans |
 
## Architecture
 
```
Editors ──► Drupal 11 (Pantheon)
              │  Lupus Decoupled + Custom Elements
              │  GET /ce-api/<path>   → one JSON response per page
              ▼
        Nuxt 4 frontend (this repo) ──► Netlify
              │  a wildcard route fetches the page;
              │  each custom element in the response is rendered by a Vue component
              ▼
          Visitors
```
 
Drupal stays in charge of URLs, content structure, metatags and forms. The frontend only decides
how every element looks.
 
## Getting started
 
### Prerequisites
 
- A recent Node.js (Nuxt 4.7 needs Node 22.22.3+ or 24.15+; check the Nuxt docs for the current requirement)
- A Drupal backend running Lupus Decoupled that exposes the `/ce-api` endpoint
  (see [Backend requirements](#backend-requirements-private-repository))
 
### Install and run
 
```bash
npm install
cp .env.example .env     # then edit the value
npm run dev              # http://localhost:3000
```
 
Other commands:
 
```bash
npm run build            # production build
npm run preview          # preview the production build
npx eslint .             # lint (add --fix to auto-fix)
```
 
### Environment variables
 
| Variable | Description |
|---|---|
| `NUXT_PUBLIC_DRUPAL_CE_DRUPAL_BASE_URL` | Base URL of the Drupal backend, without a trailing slash |
 
The module reads this variable at runtime, so no backend address is committed to the repository.
`.env` is git-ignored; `.env.example` shows the expected format.
 
`nuxt.config.ts` (simplified):
 
```ts
export default defineNuxtConfig({
  modules: ['nuxtjs-drupal-ce', '@nuxt/icon', 'nuxt-swiper', '@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  drupalCe: {
    // Provided through NUXT_PUBLIC_DRUPAL_CE_DRUPAL_BASE_URL
    drupalBaseUrl: process.env.NUXT_PUBLIC_DRUPAL_CE_DRUPAL_BASE_URL,
    serverApiProxy: false, // the browser talks to Drupal directly
  },
})
```
 
## Project structure (simplified)
 
```
app/
├── app.vue
├── assets/css/main.css        # design tokens (colors, typography, spacing) and utility classes
├── components/
│   ├── global/                # components resolved from Drupal custom elements
│   └── …                      # UI helpers used by those components (cards, navigation, …)
├── composables/               # useSlotText, useWebformBlocks
├── layouts/                   # default layout and a dedicated layout for "Request a quote"
└── utils/drupal.ts            # imgFromHtml, slugify, drupalHref, …
public/                        # static assets (fonts, logo)
nuxt.config.ts
```
 
## How Drupal data maps to components
 
The API returns each page as a tree of **custom elements**, for example `node-about` containing
`paragraph-about-hero-section`. `nuxtjs-drupal-ce` registers a wildcard route, fetches the page from
`/ce-api/<path>` and renders every element with a **global component whose name matches the element**.
 
Components live in `app/components/global/`. Nuxt derives the component name from the file path, so both
of these resolve to the element `paragraph-about-team-section`:
 
- `paragraph-about-team-section.vue`
- `Paragraph/About/TeamSection.vue`
 
If no component matches, the module falls back to progressively more generic names
(`node-custom--default.vue`, `node--default.vue`, …).
 
| Drupal element | Purpose |
|---|---|
| `node-home`, `node-about`, `node-contact`, `node-request` | Pages composed of sections |
| `node-services`, `node-portfolio`, `node-blog`, `node-team` | Single content pages |
| `drupal-view-services-page`, `drupal-view-portfolio-page`, `drupal-view-team-page`, `drupal-view-blog-page` | Listing pages (Drupal Views) |
| `paragraph-*` | Page sections: heroes, services, about, mission, team, contact, CTA, … |
| `paragraph-social-items-block` | Social links |
| `drupal-form--default` | Generic renderer for Drupal Webforms |
 
## API response shape: props vs slots
 
This is the part that is hardest to find in the documentation. A field can reach the frontend in
different forms, depending on how the element is configured in Drupal's Custom Elements display:
 
1. **Simple fields** arrive in `props` (strings, links, images as an HTML fragment).
2. **Formatted text** often arrives in `slots` as an array of HTML strings.
3. **Referenced paragraphs** can arrive either as nested objects inside `props` or as slots.
4. **Unconfigured sections** arrive as empty objects (`{}`).
 
Simplified, sanitized example:
 
```json
{
  "element": "node-portfolio",
  "props": {
    "title": "Interior design in San Francisco",
    "date": "2026-11-09",
    "image": {
      "element": "field-image",
      "content": "<div class=\"field\"><img src=\"https://cms.example.com/sites/default/files/project.jpg\" width=\"1600\" height=\"664\" alt=\"portfolio\"></div>"
    }
  },
  "slots": {
    "shortText": ["<p>Short description…</p>"],
    "fullText": ["<h2>The initial concepts</h2><p>…</p>"]
  }
}
```
 
Listing pages (Views) return their rows inside a slot:
 
```json
{
  "element": "drupal-view-blog-page",
  "props": { "pager": { "totalPages": 2, "current": 0 } },
  "slots": { "rows": [ { "element": "node-blog", "props": { "title": "…" }, "slots": { "shortText": ["…"] } } ] }
}
```
 
### How components deal with it
 
| Situation | Approach |
|---|---|
| Field arrives in `props` | Declare it in `defineProps` and use it directly |
| HTML arrives in `slots` | Read it with `useSlotText()` (`html('fullText')`) and render with `v-html` |
| A section may be empty | Guard with `v-if="section?.element"` |
| Image field (HTML fragment) | Extract `src`/`alt` with `imgFromHtml()` |
| Internal link (`internal:/contact`) | Convert with `drupalHref()` and use `<NuxtLink :to>` |
| View rows | Call `fetchPage(route.path)` and read `content.slots.rows` (rows are not passed as props) |
 
`v-html` is used only for content authored by trusted editors in Drupal.
 
## Conventions and patterns
 
- **Design tokens:** colors, typography, spacing and layout helpers are CSS variables and utility classes in `app/assets/css/main.css`.
- **Body classes:** pages add a class with `useHead({ bodyAttrs: { class: 'page-…' } })`, so headers and footers can be styled per page.
- **Single-page URLs from lists:** links to detail pages are built from the title with `slugify()`. This only works if Drupal's Pathauto
  is configured to generate the same slug (see backend notes).
- **Forms:** Drupal renders the Webform markup. `drupal-form--default.vue` outputs it with `v-html` and posts to the current route;
  the `nuxtjs-drupal-ce` form handler middleware forwards the POST to Drupal. Confirmation is set to *Inline* in Webform.
  Honeypot is enabled for webforms. Fields use proper `autocomplete` tokens (`name`, `email`, `tel`).
- **SEO:** metadata comes from Drupal (`metatags` in the API response) and is applied by the module. Listing pages need
  *Metatag Views* on the backend.
- **Images:** served from Drupal as originals with absolute URLs, rendered with plain `<img loading="lazy">`.
 
## Backend requirements (private repository)
 
The backend is not part of this repository. To reproduce the project you need a Drupal 11 site with:
 
- `lupus_decoupled` (with `custom_elements` and `lupus_ce_renderer`) and the *Custom Elements UI* submodule
- Paragraphs, Pathauto, Webform, Honeypot, Metatag (and Metatag Views), SVG Image, Media + Media Library
 
Configuration notes:
 
- **Custom Elements display:** enable *Automatic processing* on every content type and paragraph type that is exposed,
  at each nesting level; otherwise nested sections arrive empty.
- **Listing pages:** create the View with a *Custom elements display page*, format *Custom elements style*, row *Content*.
- **Pathauto:** empty the *Strings to remove* setting so aliases equal the title with hyphens.
- **Webforms:** confirmation type *Inline*; the form is placed through a block limited to its page.
- **Frontend Base URL:** in the Lupus Decoupled settings, set it to the public URL of the frontend so canonical links are correct.
 
## Deployment
 
Deployed on Netlify from this repository.
 
1. Create the site from the repository.
2. Add the environment variable `NUXT_PUBLIC_DRUPAL_CE_DRUPAL_BASE_URL`.
3. Redeploy after changing environment variables.
4. In Drupal, set the Frontend Base URL to the Netlify (or custom domain) URL.
 
If you see CORS errors, make sure the backend allows the frontend origin.
 
## Known limitations
 
- The project cannot run without a compatible Lupus Decoupled backend.
- Images are not optimized by the frontend yet (Nuxt Image is planned).
- Some ESLint warnings remain (`no-explicit-any` on API data); there are no errors.
- No automated tests yet.
 
## Credits and licenses
 
- **Design:** based on *Construktion X – Construction Website Free Template for Figma* by
  [BRIX Templates](https://brixtemplates.com/), licensed under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The design was modified for this project.
- **Font:** [Mona Sans](https://github.com/github/mona-sans), SIL Open Font License.
- **Icons:** Font Awesome Free, through Iconify (see the Font Awesome Free license).
- **Photography:** placeholder images from the template (Unsplash/Pexels sources); replace with your own before production use.
 
## License
 
TODO: add a `LICENSE` file for the code before publishing. Third-party assets keep their own licenses (see above).
