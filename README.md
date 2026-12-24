# Mr. CHACHAR — Author Website

A ready-to-deploy static author site for the **Pregnancy, Unfiltered!** series.
No build step, no framework, no external CDN. Upload this folder as-is.

**Files:** `index.html` · `styles.css` · `script.js` · `assets/` · `404.html` · `robots.txt` · `site.webmanifest` · `.nojekyll`

A ready-to-upload zip sits next to this folder at `Author_Website_Deploy.zip` (re-zip the folder if you edit anything first).

---

## Read this first: the KDP link you sent is private

`https://kdp.amazon.com/en_US/bookshelf` is your logged-in KDP dashboard. It cannot be used as a public link — visitors would hit a login wall, and it exposes nothing useful about the books.

A public Amazon link looks like:

```
https://www.amazon.com/dp/B0XXXXXXXX
```

You can get the ASIN from your KDP Bookshelf (the book's detail page) or from the live Amazon product page. Until you paste the real links, the site uses **Amazon search links** that work but are not ideal.

---

## Live deployment (GitHub Pages) — status 2026-12-20

**Repo:** `advchachar/AuthorLandingPage` (Pages enabled, branch `main`, root).
**Working subpath URL:** `https://advchachar.github.io/AuthorLandingPage/`
**Pinterest profile website field:** `advchachar.github.io` — currently **404** because the repo is not named `advchachar.github.io` and the site is served from the subpath.

**Two things missing on the live site (fix before sending traffic):**

1. The `assets/` folder is not in the GitHub repo. The live page has no cover image, no fonts, no favicon, and the free-sample PDF is a 404. Upload the whole `assets` folder from this directory to the repo root (GitHub → repo → **Add file → Upload files** → drag the `assets` folder → Commit).
2. Either **rename the repo** `AuthorLandingPage` → `advchachar.github.io` (Settings → General → Repository name) so the existing Pinterest link `https://advchachar.github.io/` works, **or** change the Pinterest website field to `https://advchachar.github.io/AuthorLandingPage/`. The local OG/Twitter/JSON-LD URLs now point to `https://advchachar.github.io/` (root), which matches the rename option.

After uploading, open the live URL on mobile and check: cover loads, fonts load, **Download the free sample (PDF)** works, **Buy the paperback** opens `B0HWY3V469`, **Kindle edition** opens `B0HWYQYGDN`.

**Email:** the email button now uses the real inbox `chachar1819@gmail.com` (set 2026-12-23; replaced the `hello@mrchachar.com` placeholder).

---

## Replace before publishing

| Place | What to change |
|---|---|
| Book 1 links | **Live:** paperback `https://www.amazon.com/dp/B0HWY3V469` (ISBN 9798153170091) and Kindle `https://www.amazon.com/dp/B0HWYQYGDN` — update only if Amazon changes the ASINs |
| Book 2 status | **Not live yet (confirmed 2026-12-20):** shows "Coming soon" with a "Get launch news" link — add a real buy button when it launches |
| Footer "All books" | `https://www.amazon.com/s?k=Mr+CHACHAR&i=stripbooks` → your Amazon author page or storefront |
| Email | `chachar1819@gmail.com` (live in `index.html` since 2026-12-23; replaced placeholder `hello@mrchachar.com`) |
| Pinterest | **Live:** `https://www.pinterest.com/mrchacharbooks/` (confirmed 2026-12-20) |
| Domain | Live site: `https://advchachar.github.io/` (OG tags + JSON-LD already point here). If you later buy a custom domain, replace every `https://advchachar.github.io/` in `index.html` with it. |
| Book 3 status | **Not live yet:** "Coming soon" → a real buy button when it is live |
| Prices | `$13.99` / `$6.99` if they change |

Search `index.html` for `AMAZON`, `PINTEREST`, `EMAIL`, and `advchachar.github.io`.

### When Book 2 or Book 3 goes live

In `index.html`, find that book's card. Remove the badge line inside `.book-card-cover`:

```html
<span class="status">Coming soon</span>
```

Replace its "Get launch news" link with the product URL:

```html
<a class="btn btn-primary btn-block" href="https://www.amazon.com/dp/YOUR_ASIN" target="_blank" rel="noopener">Buy on Amazon</a>
```

Then delete the `book-card--soon` class from that card's `<article>` and update the "Replace before publishing" table above.

---

## Publish in about two minutes (Netlify Drop)

1. Go to **https://app.netlify.com/drop**.
2. Drag the whole `Author_Website` folder onto the page (or drag a zip of it).
3. Sign in with email/GitHub when prompted so the site is saved to your account.
4. Site settings → **Change site name** → `mrchachar` (or similar).
5. Your site is live at `https://mrchachar.netlify.app`.

Free, HTTPS included. Add a custom domain later under **Domain management**.

## Other free hosts

**Cloudflare Pages**
1. Go to **https://dash.cloudflare.com** → Workers & Pages → Create → Pages → Upload assets.
2. Upload the folder or zip.
3. Project name: `mrchachar`. Deploy.

**GitHub Pages (current host)**
1. Repo: `advchachar/AuthorLandingPage` → rename it to `advchachar.github.io` (Settings → General → Repository name) so the site serves at the root.
2. Upload **all** files and the `assets` folder to the repo root (not the folder itself). The `assets` folder is currently missing from the repo.
3. Settings → Pages → Deploy from a branch → `main` / root.
4. URL: `https://advchachar.github.io/`.

If you keep the repo named `AuthorLandingPage`, the URL is `https://advchachar.github.io/AuthorLandingPage/`; change `"start_url": "/"` in `site.webmanifest` to `"start_url": "./"` and update the OG/Twitter URLs in `index.html` to the subpath.

---

## Custom domain (optional, about $10–15/year)

1. Buy a domain (Cloudflare Registrar, Namecheap, Porkbun).
2. Netlify: **Domain management → Add a domain** and follow the DNS instructions.
   Cloudflare Pages: **Custom domains → Set up a domain**.
3. Update every `https://advchachar.github.io/` in `index.html` to your real domain.
4. Re-test the social preview image after the domain is live.

The `og:image` and `twitter:image` tags need a full URL to work. They currently point at `https://advchachar.github.io/assets/og-image.jpg` — replace that domain if yours is different.

---

## Preview locally

Double-clicking `index.html` mostly works, but some browsers block local font files. For a clean preview:

```powershell
cd "D:\my Books\Pregnancy_Unfiltered\Author_Website"
python -m http.server 8000
```

Then open **http://localhost:8000**.

---

## What's in the folder

```
Author_Website/
  index.html                  single-page author site
  styles.css                  all styling, responsive
  script.js                   mobile menu, scroll reveal, year
  404.html                    branded not-found page
  robots.txt                  allow all crawlers
  site.webmanifest            installable-site metadata
  .nojekyll                   tells GitHub Pages to serve files as-is
  assets/
    covers/book1.jpg          web-optimized covers
    covers/book2.jpg
    covers/book3.jpg
    fonts/                    self-hosted WOFF2 (no Google Fonts)
    sample-page-1.png         sample previews
    sample-page-3.png
    pregnancy-unfiltered-sample.pdf
    og-image.jpg              1200 × 630 social preview
    favicon.svg
    apple-touch-icon.png
```

---

## QA checklist before you share the link

- [ ] Book 1 buttons open the live paperback (`B0HWY3V469`) and Kindle (`B0HWYQYGDN`) pages.
- [ ] Books 2 and 3 say "Coming soon" only while they are actually coming soon.
- [ ] Email button opens your real inbox.
- [ ] The sample PDF downloads and opens.
- [ ] Mobile menu opens, closes, and closes after tapping a link.
- [ ] No horizontal scrolling at 360 px wide.
- [ ] Prices match Amazon.
- [ ] Social preview looks right (test with https://www.opengraph.xyz after deploying).
- [ ] Lighthouse mobile score is reasonable (Chrome DevTools → Lighthouse).

---

## Content rules (keep these)

- No medical claims. The footer disclaimer stays.
- No fake reviews, testimonials, or star ratings.
- No Amazon/Prime logos, badges, or UI screenshots.
- No "bestseller" or "#1" claims unless Amazon actually displays the badge.
- No prices in the A+ Content or KDP description — prices are fine on this site.
- "Support person" means anyone in your corner. Keep the language inclusive and body-neutral.

## Do not upload to KDP

This folder is the website only. Do not upload these files to KDP, and do not mix them with the interior/cover files in `V2\Uploading Files`.
