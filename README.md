<div align="center">
  <img src="./assets/readme/hero.png" width="880" alt="MAULANA FARIS — AL GHIFARI · Computer Science · UGM · Open to internships" />
</div>

<div align="center">

### I build web products end to end — then try to break them.

Computer Science at **Universitas Gadjah Mada**. Bakti BCA 2026 awardee, 700 students across 20 universities.
Currently rebuilding a regency tourism platform with a six-person team.

<sub>Source for <a href="https://maulana.app"><b>maulana.app</b></a> — my portfolio, and the only CV I actually maintain.</sub>

</div>

---

## Pick a card

<div align="center">
  <img src="./assets/readme/deck.png" width="704" alt="Five cards: Work, Play, Stack, About, Contact" />
</div>

The site opens with a hand of five cards. Not a menu — a deal.
Each card is a different way to read the same person, and every one of them is a real route.

| Card | What it shows | Route |
| :--- | :--- | :--- |
| **Work** | Four shipped projects, from a tofu-SME bookkeeping PWA to a national competition platform | [`/work`](https://maulana.app/work) |
| **Play** | A 14-card collectible deck — the parts of the journey that never fit on a CV | [`/play`](https://maulana.app/play) |
| **Stack** | 16 tools, honestly scored. Not everything is a 10 | [`/stack`](https://maulana.app/stack) |
| **About** | The long version, including the parts I got wrong | [`/about`](https://maulana.app/about) |
| **Contact** | One email address. No forms, no funnels | [`/contact`](https://maulana.app/contact) |

## The story

Most portfolios are a grid of screenshots and a list of logos. They answer *what* and skip *why*.

This one is built as a deck because a career is not a straight line — it is a hand you were dealt, plus the choices you made about which card to play. So the home page deals five, the Play page turns the last two years into 14 collectible cards, and every card opens into a story with photos, numbers, and a date.

Underneath the pixel veneer it is a serious Next.js app: static-rendered routes, hand-tuned responsive geometry, reduced-motion support, focus rings that pass a keyboard test, and zero third-party UI components.

## Selected work

| Project | What it is | Year |
| :--- | :--- | :--- |
| **[APECX 2026 Web Platform](https://maulana.app/work/apecx-2026)** | Core sections of a national competition platform — about, navbar, sponsor CTA, archive gallery | 2026 |
| **[MALPRES 2025 Web Platform](https://maulana.app/work/malpres-2025)** | Rundown and gallery pages for FMIPA UGM's faculty appreciation night, live through voting week | 2025 |
| **[Buku Tahu](https://maulana.app/work/buku-tahu)** | A bookkeeping PWA for tofu SMEs in Yogyakarta — income, expenses, receivables | 2025 |
| **[A Star Shop](https://maulana.app/work/astar)** | A storefront build | 2025 |

## The stack

`Next.js 15` (App Router) · `React 19` · `TypeScript` · custom CSS with design tokens · `next/font`

No component library. No CSS framework doing the layout. The pixel frames, the card fan, the hover lift and the reduced-motion fallback are all hand-written CSS with tokens defined in `src/app/globals.css`.

## Under the hood

<details>
<summary><b>Local development</b></summary>

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```
</details>

<details>
<summary><b>Routes and assets</b></summary>

Routes: `/`, `/work`, `/work/[slug]`, `/play`, `/about`, `/stack`, `/contact`.
Static assets — project images, play-deck photos, CVs, resume PDFs — live in `public/`.
</details>

<details>
<summary><b>Deployment</b></summary>

Automatic on push:

- Push to `main` → **production** deploy on Vercel
- Push to any other branch → **preview** deploy on Vercel

Vercel project **portfolio** (team `fewezs-projects`), connected to `https://github.com/MaulanaFarisA/portfolio` (public, `main`).
</details>

<details>
<summary><b>Domain and DNS</b></summary>

- Primary host is the apex domain **maulana.app**
- **www.maulana.app** 308-redirects to the apex
- DNS managed at **Name.com**: an A record to Vercel (`216.198.79.1`), a CNAME for `www` to `8d7ec5dce7c9fd8f.vercel-dns-017.com`
- The Google Search Console TXT verification record lives in the Name.com zone
</details>

<details>
<summary><b>Rollback</b></summary>

1. Open the Vercel dashboard → project **portfolio**
2. Open **Deployments**
3. Select a previous known-healthy deployment
4. Click **Promote to Production**

Instant, and it does **not** trigger a rebuild.
</details>

<details>
<summary><b>CV files in <code>public/</code></b></summary>

| File | Purpose |
| :--- | :--- |
| `cv.html` | 2-page CV |
| `cv-full.html` | Long-form archive |
| `cv-ats.html` | ATS-plain variant |
| `resume.pdf` | Generated PDF served to recruiters |
| `resume-ats.pdf` | Generated ATS-friendly PDF |

`/contact` links to `/resume.pdf`.
</details>

---

<div align="center">

**Open to internships in software engineering, web development, and cybersecurity.**

[maulanafarisalghifari@gmail.com](mailto:maulanafarisalghifari@gmail.com) · [GitHub](https://github.com/MaulanaFarisA) · [LinkedIn](https://www.linkedin.com/in/maulanafaris)

<sub>Built in Yogyakarta. Pixel by pixel.</sub>

</div>
