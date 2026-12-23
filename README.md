# Hayah · حياة

A bilingual (Arabic RTL and English) web system for an Obstetrics & Gynecology department: a public site for patients and private dashboards for patients, nurses, doctors and the admin.

![Home page](docs/screenshots/home.jpg)

| English, dark mode | Pregnancy journey |
| --- | --- |
| ![Home page in English dark mode](docs/screenshots/home-en-dark.jpg) | ![Pregnancy calculator](docs/screenshots/pregnancy.jpg) |

## Features

**Public site**
- Home hero with a live price estimate for a visit
- 40-week pregnancy dial with a size picture for each stage
- Due-date calculator, kick counter and contraction timer (`/pregnancy`)
- Pregnancy warning signs with a one-tap call button on public pages
- Quick search across the site (`Ctrl + K`)
- Services and prices, live doctors list, FAQ, contact form and WhatsApp link
- Awareness library with saved articles and a newsletter sign-up
- Arabic and English, light and dark, reduced-motion support

**Dashboards**

| Role | Can do |
| --- | --- |
| Patient | Book and cancel appointments, add them to a calendar, view bills, use the pregnancy tools, upload scans and reports, print her file |
| Nurse | Record vitals and add tasks |
| Doctor | See own patients and appointments, mark visits completed, upload files, set weekly schedule, submit articles |
| Admin | Create staff accounts, manage billing, view statistics, export CSV, read contact messages, approve articles |

## Built with

React 19, TanStack Start and Router, TypeScript, Tailwind CSS 4, shadcn/ui, Recharts, Supabase (Postgres, Auth, Row Level Security, Storage), Vite and Vitest.

## Run it locally

You need Node.js 22.12 or newer and a free [Supabase](https://supabase.com) project.

1. **Install**
   ```bash
   npm install
   cp .env.example .env
   ```
2. **Fill in `.env`** with the values from your Supabase project settings. `SUPABASE_SERVICE_ROLE_KEY` is server-only. Never commit it or give it a `VITE_` prefix.
3. **Create the database.** In the Supabase SQL editor, run every file in `drizzle/migrations/` in order, from `0000` to `0011`.
4. **Start**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.
5. **Create the admin.** The first account that registers becomes the admin, so register it yourself before sharing the link. The admin then creates doctor and nurse accounts.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm test` | Tests |
| `npm run typecheck` | Type checking |
| `npm run lint` | Linting |

## Project layout

```
src/routes/       pages (one file per URL)
src/components/   shared components
src/lib/          logic: booking, pregnancy, calendar, CSV, staff actions
src/data/         clinic details, articles, FAQ
drizzle/          database migrations
docs/             ERD and screenshots
```

The database design is described in [`docs/ERD.md`](docs/ERD.md).

## Deploying

Import the repository into a host such as Vercel and add the variables from `.env.example` in its settings.

## Before real use

- Phone numbers, address and email in `src/data/clinic.ts` are placeholders.
- The medical content is for awareness only and should be reviewed by a doctor.

## Team

Ashraqat · Mohamed Hossam · Youssef Nabeel
