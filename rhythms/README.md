# Epiphany House rhythm

The rhythm of gatherings at Epiphany House: the master list, the Rhythms page and the homepage "Coming up" module. A push here updates the website; nobody needs to edit WordPress.

| File | What it is | How the site picks it up |
| --- | --- | --- |
| `data.json` | **The master list**: weekly and monthly gatherings, cancellations (`skip`), closures (e.g. Christmas break), hand-added one-offs (`special`) | The WPCode snippet **EH calendar (A)** reads it every 5 minutes and clears the SiteGround cache when it changes. The page, homepage, app, calendar feeds and reminders all follow. |
| `rhythms.js` | The Rhythms page (built) | Loaded by the page's Custom HTML block |
| `coming-up.js` | The homepage "Coming up" module (built) | Loaded by the homepage's Elementor HTML widget |
| `newsletter.js` | The homepage newsletter sign-up (built). Sends each sign-up to GHL (Epiphany House) through the website inbound webhook, with `form=newsletter` and `tags=eh-newsletter` | Loaded by the homepage's Elementor HTML widget |
| `contact.js` | The Contact page message form (built). Sends the same data to the same GHL webhook as the Get involved pop-up's "Send a message" (`form=message`). If the newsletter box is ticked it then sends a second `form=newsletter` post, so the existing GHL step tags `eh-newsletter` | Loaded by the Contact page's Elementor HTML widget |
| `src/` | The sources of the two scripts (markup + CSS, and code) | Run `python3 rhythms/build.py` after editing, then push |
| `app/index.html`, `app/sw.js` | The phone app at epiphanyhouse.co.uk/app/ | The snippet checks every 10 minutes and copies any changed file to the server. Bump `VERSION` in `sw.js` with each change so installed phones refresh. |
| `wordpress/eh-calendar-A.php` | Copy of the WPCode snippet that serves the data, calendar feed (`/wp-json/eh/v1/rhythm.ics`) and JSON (`/wp-json/eh/v1/rhythm.json`) | Reference copy; it only needs pasting into WPCode if the snippet itself changes |

GitHub Pages caches files for up to 10 minutes, so allow about 15 minutes for a change to show.

## What the website holds

```html
<!-- Rhythms page (Custom HTML block) -->
<div id="eh-rhythm-mount"></div>
<script src="https://steveyjones.github.io/eh-pages/rhythms/rhythms.js"></script>

<!-- Homepage (Elementor HTML widget) -->
<div id="eh-coming-mount"></div>
<script src="https://steveyjones.github.io/eh-pages/rhythms/coming-up.js"></script>
```

## Common changes to `data.json`

- **Cancel one gathering on one date:** add `"skip": ["2026-12-10"]` to it.
- **A break with no regular gatherings:** add to `closures`, e.g. `{"from": "2026-12-21", "to": "2027-01-02", "name": "Christmas break"}`. Bank holidays are handled automatically.
- **Change a time:** edit `t` (24-hour). Remove `t` for "time to be confirmed".
- **One-off event:** add to `special`: `{"name": "...", "date": "2027-03-01", "t": "19:00", "dur": 60, "cat": "P", "where": "Epiphany House", "expect": ""}`. Add `"away": true` if it is not at Epiphany House, so calendar entries carry the right place. Events in the Outlook calendar are added automatically too.

## Not covered here

The app's icons, manifest and OneSignal files stay on the server as they are; only `index.html` and `sw.js` are synced.
