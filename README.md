# ARIVOLI'27 — National Level Technical Symposium

The official event website for **ARIVOLI'27**, a national-level technical symposium hosted by the **Knowledge Institute of Technology (KIOT), Salem, Tamil Nadu**.

Explore student competitions, hands-on technology workshops, and non-technical events, and find symposium registration and venue information.

## Event details

| | |
|---|---|
| **Date** | January 21, 2027 |
| **Time** | From 9:00 AM IST |
| **Venue** | Knowledge Institute of Technology, Kakapalayam, Salem, Tamil Nadu 637504 |
| **Hosted by** | Departments of CSE, IT, CSBS, and AI&DS |

**[Register for ARIVOLI'27](https://forms.gle/93B2gCwQx7P7Qi9Z7)**

## About the symposium

ARIVOLI'27 brings students together at KIOT for a day of technical challenges, practical workshops, and non-technical activities. The event program includes opportunities to explore areas such as artificial intelligence, software development, networking, and problem-solving.

Visit the website to browse the event categories, review individual event details, view the schedule, and find contact information.

## Technology

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Build and preview

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Deployment

The project is configured for Vercel with Vite as the build tool. The `vercel.json` file sets `dist/` as the output directory and routes application paths to the SPA entry point.

## Project structure

```text
public/              Event, campus, and partner images
src/components/      Page sections and interface components
src/data/site.js     Symposium details and navigation links
src/data/events.js   Event descriptions and categories
src/index.css        Tailwind layers and shared styles
```

## Search and sharing metadata

The page title, search description, theme color, and Open Graph preview metadata are maintained in `index.html`. Keep this information accurate when event details change. For production indexing, use the public deployment URL when configuring Google Search Console.
