# Ni-Wakati Sports Africa

Public site for Ni-Wakati Sports Africa, a Nairobi non-profit that uses emerging sports, girls' football, adaptive play, and a CONIFA football identity so more young people can play.

The design follows the section flow of a club site: a photo hero, statement bands, a gallery, and a contact close. Colours come from the Ni-Wakati logo. Photography and wording are the organisation's own.

## Stack

- Next.js 15 (App Router)
- React 19
- CSS in `app/globals.css` (no Tailwind)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Pages

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/programmes` | Programmes |
| `/partners` | Partners |
| `/sports` | Emerging sports |
| `/gallery` | Gallery |
| `/conifa` | CONIFA |
| `/founders` | People |
| `/contact` | Contact |

## Deploy on Vercel

Import [etiditalex/Ni-wakati-sports-africa](https://github.com/etiditalex/Ni-wakati-sports-africa). Vercel detects Next.js from the repository root. No environment variables are required.

Photos are served from Cloudinary. The logo in the header is `public/logo.jpg`.

## Content

History, figures, and partner notes follow public profiles, partner announcements, and CONIFA's own pages. The contact form confirms on the page and does not send email. Founding-year sources do not agree, so the About page keeps that spread instead of picking one year.
