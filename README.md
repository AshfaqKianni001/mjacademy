# MJ Forces Academy — Web Platform

Official website and free online test-preparation portal for **MJ Forces Academy** (Karak, Khyber Pakhtunkhwa), built with Next.js App Router, TypeScript, and Tailwind CSS.

## Tech Stack
- **Framework**: Next.js 15 (App Router) + TypeScript (strict)
- **Styling**: Tailwind CSS with custom CSS variables (`--green-900`, `--green-700`, `--gold`, `--gold-light`, `--white`, `--bg-soft`)
- **Icons & Motion**: `lucide-react` and `framer-motion`
- **Fonts**: `Oswald`, `Inter`, and `Noto Nastaliq Urdu` via `next/font/google`
- **Data**: Typed TypeScript data files under `/data` and JSON question banks under `/data/questions`

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run a production build locally:

```bash
npm run build
npm start
```

## Editing Academy Contact & Stats
All academy contact details, phone/WhatsApp links, YouTube URL, stats strip, and disclaimer live in one file:
- `data/site.ts`

## How to Add a New Course
All 20 courses across Army, Navy, and PAF are generated dynamically from:
- `data/courses.ts`

To add a new course:
1. Open `data/courses.ts`.
2. Add a new `Course` object to the `COURSES` array with `force` (`"army" | "navy" | "paf"`), `slug`, `name`, `overview`, `eligibilitySummary`, `selectionStages`, `tips`, `jobDetails`, and `testPattern`.
3. Next.js will automatically generate:
   - `/{force}/{slug}` (Preparation Hub)
   - `/{force}/{slug}/job-details` (Eligibility & Registration)
   - `/{force}/{slug}/test-series` (Free Test Series)
   - Header mega-menu and `sitemap.xml` entries.

## How to Add or Edit Quiz Questions
1. Topic metadata (title, duration, optional `youtubeId`, optional `notesHref`) is defined in `data/testSeries.ts`.
2. Questions for each topic live in `data/questions/{topic-slug}.json` using this schema:

```json
[
  {
    "id": "analogy-1",
    "question": "Doctor : Hospital :: Teacher : ?",
    "options": ["School", "Court", "Bank", "Factory"],
    "answerIndex": 0,
    "explanation": "A doctor works in a hospital; a teacher works in a school."
  }
]
```

- `answerIndex` is zero-based (`0` = A, `1` = B, `2` = C, `3` = D).
- If a topic JSON file is missing or empty, the Test Series page automatically displays a **Coming Soon** badge.

## Contact Form Integration
The contact form submits to `app/api/contact/route.ts`. Plug in your preferred email provider (Resend, Nodemailer) or Google Sheets Apps Script webhook at the `TODO` comment in `app/api/contact/route.ts`.

## Deploying to Vercel
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com).
3. Keep the default Next.js build settings (`npm run build`).
4. Update `siteConfig.url` in `data/site.ts` to your production domain so `sitemap.xml`, `robots.txt`, and OpenGraph metadata point to the live URL.

