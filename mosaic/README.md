# Mosaic demo site

A clickable demo for Mosaic Mennonite Conference: portals, a learning platform and website concepts. Everything is sample data. Nothing is live, and nothing is saved anywhere except the language choice in the visitor's own browser.

## Pages

| File | What it shows |
| --- | --- |
| `index.html` | Landing page with links to every demo |
| `credentialing.html` | Credentialing manager: drag-and-drop pipeline from enquiry to ordination |
| `candidate.html` | Candidate portal: journey, next steps, licensing documents, Log learning |
| `coaching.html` | Leadership minister: coaching care for around ten pastors |
| `ministry-hub.html` | Ministry Hub: life after ordination, safe church renewals |
| `oversight.html` | Oversight portal for the credentialing lead |
| `learning.html` | Mosaic Institute course with reflection, tutor and role-play (scripted replies) |
| `data-protection.html` | How data is protected |
| `concept-a.html`, `concept-b.html`, `concept-c.html` | Homepage concepts |
| `living-mosaic.html` | Living mosaic tile homepage |

Every portal page has a language picker (six languages, Spanish by default). The choice is stored in the browser under `mosaic-portal-lang`, so it carries across pages.

## How it works

Each page holds three parts:

- `<script type="text/x-dc-template" id="dc-tpl">`: the page markup, with `{{holes}}`, `<sc-for>` and `<sc-if>`.
- `<script type="text/x-dc" id="dc-logic">`: the page logic, a `class Component extends DCLogic` with `renderVals()`.
- `assets/dc-lite.js`: a small runtime that renders the template from the logic and updates the page with `assets/morphdom-umd.min.js` (morphdom 2.7.4, MIT).

There is no build step to host it. Any static host works, such as GitHub Pages.

## GHL pages (Mosaic - Leaders sub-account)

Each GHL page holds one Custom Code element and nothing else:

```html
<div class="mosaic-page" data-page="credentialing"></div>
<script src="https://steveyjones.github.io/eh-pages/mosaic/embed.js"></script>
```

`data-page` is the file name without `.html`. By default the page fills the browser window over the GHL page; add `data-mode="inline"` to keep it inside the GHL layout instead. `embed.js` loads the page fresh from GitHub on each visit, so a push shows on GHL within a few minutes and GHL never needs editing.

## Updating

Edit the template or the logic inside a page and push. To change wording in one language, find the language block in that page's logic (`en`, `es`, `vi`, `id`, `ht`, `zh-Hant`) and change the string there.

The landing page and the top demo bar are plain HTML in `index.html` and at the top of each page.

## Notes

- The learning page tries a live AI connection only inside the Claude design canvas. On this site it always uses its scripted demo replies (English and Spanish).
- Fonts load from Google Fonts. Logos are in `assets/` as SVG.
