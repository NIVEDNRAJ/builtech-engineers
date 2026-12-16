# BQu Builders & Architectural Design Studio — website

Single-page corporate website for **BQu Builders & Architectural Design Studio** (by BUIL-TECH Engineers & Architects, since 1986).
Built with React + Vite. It's a fully static site with no backend, deployable for free.

## Quick start

```bash
npm install
npm run dev       # local development at http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build at http://localhost:4173
```

Requires Node.js 20 or newer.

## Editing content

**All text, phone numbers, email, offices, services, projects and leadership bios are in
[`src/content/site.js`](src/content/site.js).** You don't need to touch the components to change content.

Placeholders waiting for details (search for `TODO` in `site.js`):

| What | Where in `site.js` | Notes |
|---|---|---|
| Leadership photos | `leadership.people[].photo` | Put a portrait (4:5 ratio, ~800×1000) in `public/images/`, e.g. `/images/arshith-j.webp` |
| Office hours | `contact.hours` | Hidden until filled |
| Instagram / Facebook / LinkedIn | `social[].url` | Icons appear in the footer once a URL is set |
| Engineer licence details | `whyUs.credentials` | A “Licences & registrations” panel appears once entries exist |
| Contact form key | `contact.web3formsAccessKey` | See below |

### Contact form (Web3Forms — free)

1. Go to <https://web3forms.com>, enter **contact@bqubuilders.com** and request an access key.
2. Paste the key into `contact.web3formsAccessKey` in `site.js`, rebuild and redeploy.

Enquiries then arrive in that inbox (free tier: 250 submissions/month). The key is safe to publish.
Until a key is set, submitting the form opens the visitor's email app with the enquiry pre-filled.

### Adding project photos

Add WebP files to `public/images/` named `<name>-640.webp` and `<name>-1280.webp`, register them in
[`src/content/images.js`](src/content/images.js) with their pixel size, then add an entry to `projects.items` in `site.js`.
Keep 3D renders labelled `status: '3D design'`.

## Structure

```
public/
  brand/        logo variants (colour + reversed for dark backgrounds)
  images/       optimised WebP photographs (two sizes each)
  BQu-Company-Profile.pdf   downloadable brochure
src/
  content/      site.js (all content), images.js (image manifest)
  components/   one component + CSS file per section; ui/ shared pieces
  hooks/        useScrollSpy
  styles/       tokens.css (brand colours, type, spacing), base.css
```

Brand colours (sampled from the logo) and typography are defined once in
[`src/styles/tokens.css`](src/styles/tokens.css).

## Deployment — Cloudflare Pages (free)

### 1. Put the code on GitHub
1. Create a free account at <https://github.com> and a new **private** repository (e.g. `bqu-website`).
2. In this folder:
   ```bash
   git add -A
   git commit -m "BQu website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/bqu-website.git
   git push -u origin main
   ```

### 2. Create the Cloudflare Pages project
1. Sign up free at <https://dash.cloudflare.com>.
2. **Workers & Pages → Create → Pages → Connect to Git** → choose the repository.
3. Build settings:
   - Framework preset: **Vite** (or *None*)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22` (Vite 8 needs Node 20.19+ or 22.12+)
4. **Save and Deploy.** The site goes live at `https://<project>.pages.dev` in about a minute.
   Every later `git push` redeploys automatically.

*No GitHub?* Choose **Upload assets** instead and drag in the `dist` folder after running `npm run build`.
You'll need to re-upload after each change.

### 3. Connect bqubuilders.com (bought at Hostinger)
The simplest, fully supported route is to let Cloudflare manage the domain's DNS. Hosting stays free.

1. In Cloudflare: **Add a domain** → `bqubuilders.com` → **Free plan**. Cloudflare copies the existing DNS records.
2. **Important if you use Hostinger email:** check that the **MX**, **SPF (TXT)** and **DKIM**
   records from Hostinger's DNS zone appear in Cloudflare's DNS list. Add any missing ones by hand,
   otherwise email to contact@bqubuilders.com will stop working.
3. In Hostinger hPanel: **Domains → bqubuilders.com → DNS / Nameservers → Change nameservers**, and enter
   the two nameservers Cloudflare shows you. Propagation takes from a few minutes up to 24 hours.
4. In Cloudflare: **Workers & Pages → your project → Custom domains → Set up a custom domain** →
   add `bqubuilders.com`, then repeat for `www.bqubuilders.com`. HTTPS certificates are issued automatically.
5. Optional: redirect `www` to the bare domain (or the reverse) with a Cloudflare **Redirect Rule**.
   The site's canonical URL is `https://www.bqubuilders.com/`. If you make the bare domain primary,
   update the URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

**Costs:** hosting, SSL and Cloudflare DNS are free. The only recurring cost is the **domain renewal at Hostinger**
(already purchased). A mailbox for contact@bqubuilders.com is a separate Hostinger/Google/Zoho product if not
already included in your plan. Free alternative: **Cloudflare Email Routing**, which forwards mail sent to
contact@bqubuilders.com to an existing Gmail inbox (receive only).

### Alternatives
Netlify and Vercel also work with the same settings (build `npm run build`, output `dist`).
