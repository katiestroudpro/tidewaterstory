# Tidewater Story website

A hand-coded static site: plain HTML, one stylesheet, and a few lines of JavaScript. No build step. Netlify publishes the repo as-is.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page |
| `services.html` | Services, prices and FAQ |
| `work.html` | Blog list: client work and articles |
| `work/*.html` | Individual posts and case studies |
| `about.html` | About Katie |
| `contact.html` | Intake form (Netlify Forms) |
| `thanks.html` | Page shown after the form is sent |
| `pay.html` | Pay an invoice (Stripe link) |
| `privacy.html` | Privacy policy and payment terms |
| `404.html` | Page-not-found page |
| `css/style.css` | All styles. Colors and fonts are variables at the top |
| `js/main.js` | Mobile menu and footer year |
| `favicon.svg` | Browser tab icon |

## Before launch: fill in the placeholders

Search the repo for these and replace them:

- `$___` and `<!-- PRICE:` — starting prices on `services.html`
- `[#]`, `[50%]` and other text in square brackets — details to confirm (revision rounds, page counts, timelines, terms)
- `STRIPE_PAYMENT_LINK` — your Stripe Payment Link on `pay.html`
- `hello@tidewaterstory.com` — change if you use a different email (appears in the footer of every page)
- `.placeholder-note` boxes — the case study, sample article and privacy page

## Deploy on Netlify

1. In Netlify, choose **Add new site → Import an existing project → GitHub**, and pick `tidewaterstory`.
2. Leave the build command empty and the publish directory as `.` (already set in `netlify.toml`).
3. Every push to `main` redeploys the site.

**Form:** Netlify detects the `intake` form automatically on the first deploy. Under **Site configuration → Forms → Form notifications**, add an email notification so submissions go to your inbox. The free plan includes 100 submissions a month. Spam is filtered with a hidden honeypot field.

**Domain:** when you register tidewaterstory.com, add it under **Domain management** and follow Netlify's DNS steps. HTTPS is set up automatically.

## Common edits

**Header and footer** are copied into every page. If you change a menu link or footer line, change it on every `.html` file (search for `<!-- HEADER` and `<!-- FOOTER`).

**Add a blog post or case study**
1. Copy `work/start-with-story.html` (article) or `work/judys-sewing.html` (case study) to a new file in `work/`, such as `work/my-new-post.html`.
2. Update the `<title>`, description, heading, date and body.
3. On `work.html`, copy one `<article class="card">` block to the top of the grid and point its links to the new file.

**Add your logo** in the header: in each page's `.brand` link, replace the two `<span>` lines with
`<img src="/images/logo.svg" alt="Tidewater Story">`. The styles already size it to 48px tall.

**Add home page artwork:** put the image in `images/` and add an `<img>` inside `<div class="hero-art"></div>` on `index.html`.

**Change colors or fonts:** edit the variables at the top of `css/style.css`.

## Palette

| Name | Hex | Use |
| --- | --- | --- |
| Deep Sound | `#1F3A4D` | Headings, footer |
| Tidewater | `#3E7C7A` | Links, accents |
| Kelp | `#8FA98B` | Tags, illustrations |
| Driftwood | `#D9C7A7` | Borders |
| Sea fog | `#F4EFE6` | Page background |
| Salmon | `#D9734E` | Buttons only |

Fonts: Fraunces (headings) and Inter (body), from Google Fonts.
#tidewaterstory
