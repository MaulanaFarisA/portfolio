<div align="center">
  <img src="./assets/readme/hero.png" width="880" alt="MAULANA FARIS AL GHIFARI · Computer Science · UGM · Open to internships" />
</div>

<div align="center">

### I build web apps for small teams and local organisations.

Computer Science at **Universitas Gadjah Mada**. Bakti BCA 2026 scholar, one of 700 students from 20 universities.
Right now I intern at Kominfo Kulon Progo and Dinas Pariwisata Kulon Progo, leading a six-person team rebuilding the regency tourism site.

This repo is the source for [maulana.app](https://maulana.app).

</div>

---

## Pick a card

<div align="center">
  <img src="./assets/readme/deck.png" width="704" alt="Five cards: Work, Play, Stack, About, Contact" />
</div>

The homepage opens with five cards. A plain list of links felt boring, so every route gets a card instead. All five are real pages.

| Card | What it is | Route |
| :--- | :--- | :--- |
| **Work** | Four projects I shipped, including a bookkeeping app for a tofu shop | [`/work`](https://maulana.app/work) |
| **Play** | 14 cards about the last two years, the stuff a CV leaves out | [`/play`](https://maulana.app/play) |
| **Stack** | 16 tools with ratings. Some of them I am still bad at | [`/stack`](https://maulana.app/stack) |
| **About** | The longer story, including what I got wrong | [`/about`](https://maulana.app/about) |
| **Contact** | Email me. There is no form | [`/contact`](https://maulana.app/contact) |

## Why it looks like this

My CV could not hold everything, so I put the rest here. The Play page is the part I like most. Each card has photos, a date, and what actually happened. The animation and the card fan exist because I wanted to build them, not because anyone asked.

Under the pixel frames it is a fairly normal Next.js app. Hand-written CSS, no component library, routes rendered on the server. I did the layout, the hover states, and the reduced-motion fallback myself.

## Selected work

| Project | What it is | Year |
| :--- | :--- | :--- |
| **[APECX 2026](https://maulana.app/work/apecx-2026)** | About, navbar, sponsor section, and archive gallery for a national competition platform | 2026 |
| **[MALPRES 2025](https://maulana.app/work/malpres-2025)** | Rundown and gallery pages for FMIPA UGM faculty night, used through voting week | 2025 |
| **[Buku Tahu](https://maulana.app/work/buku-tahu)** | Bookkeeping app for tofu SMEs in Yogyakarta: income, expenses, receivables | 2025 |
| **[A Star Shop](https://maulana.app/work/astar)** | A storefront build | 2025 |

## Stack

`Next.js 15` (App Router), `React 19`, `TypeScript`, custom CSS with design tokens, `next/font`

No component library and no CSS framework doing the layout. The tokens live in `src/app/globals.css`.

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
Static assets (project images, play-deck photos, CVs, resume PDFs) live in `public/`.
</details>

<details>
<summary><b>Deployment</b></summary>

Automatic on push:

- Push to `main`: production deploy on Vercel
- Push to any other branch: preview deploy on Vercel

Vercel project **portfolio** (team `fewezs-projects`), connected to `https://github.com/MaulanaFarisA/portfolio` (public, `main`).
</details>

<details>
<summary><b>Domain and DNS</b></summary>

- Primary host is the apex domain **maulana.app**
- **www.maulana.app** 308-redirects to the apex
- DNS managed at **Name.com**: an A record to Vercel (`216.198.79.1`), a CNAME for `www` to `8d7ec5dce7c9fd8f.vercel-dns-017.com`
- The Google Search Console TXT record lives in the Name.com zone
</details>

<details>
<summary><b>Rollback</b></summary>

1. Open the Vercel dashboard, project **portfolio**
2. Open **Deployments**
3. Pick a deployment you know was healthy
4. Click **Promote to Production**

Instant, and it does not trigger a rebuild.
</details>

<details>
<summary><b>CV files in <code>public/</code></b></summary>

| File | Purpose |
| :--- | :--- |
| `cv.html` | 2-page CV |
| `cv-full.html` | Long-form archive |
| `cv-ats.html` | ATS-plain variant |
| `resume.pdf` | PDF served to recruiters |
| `resume-ats.pdf` | ATS-friendly PDF |

`/contact` links to `/resume.pdf`.
</details>

---

<div align="center">

**Open to internships in software engineering, web development, and cybersecurity.**

[maulanafarisalghifari@gmail.com](mailto:maulanafarisalghifari@gmail.com) · [GitHub](https://github.com/MaulanaFarisA) · [LinkedIn](https://www.linkedin.com/in/maulanafaris)

</div>
