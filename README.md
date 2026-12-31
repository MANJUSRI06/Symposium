# ARIVOLI'26 – National Level Technical Symposium

Official website for **ARIVOLI'26**, hosted by **Knowledge Institute of Technology (KIOT), Salem** on **January 21, 2027**.

## Tech Stack
- **React + Vite**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**

## Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deployment (Vercel)
Framework preset: **Vite** (`vercel.json` handles SPA rewrites). Build output is `dist/`.

## Project Structure
- `src/components/` – Navbar, Hero, Events (with detail modal), Schedule, About, Contact, Footer
- `src/data/` – `site.js` (links, date, CTA) and `events.js` (13 events & categories)
- `src/index.css` – Tailwind layers + glassmorphism design system
- `public/` – Logos, college accreditations, hero art and brochure

## Key Links
- **Registration:** https://forms.gle/93B2gCwQx7P7Qi9Z7
- **Rule Book:** replace `rulebookUrl` in `src/data/site.js` with the final PDF URL when available
- **Brochure:** replace `brochureUrl` in `src/data/site.js`