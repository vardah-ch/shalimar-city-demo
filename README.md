# Shalimar City & Falak Garden — Client Demo Website

A React + Vite + Tailwind CSS client-demo website for Shalimar City and Falak Garden (Mandi Bahauddin, Punjab).

## Run locally

```
npm install
npm run dev
```

## Build for production

```
npm run build
```

Output goes to `dist/`.

## Where to replace information

- **Contact details / WhatsApp number / social links:** `src/config/site.js`
- **Project copy, highlights, FAQs:** `src/data/projects.js`
- **Facilities:** `src/data/facilities.js`
- **Property types & sizes:** `src/data/properties.js`
- **Payment plans:** `src/data/paymentPlans.js`
- **Gallery photos:** `src/data/gallery.js` (swap placeholders for real image URLs)
- **Development updates:** `src/data/updates.js`
- **News:** `src/data/news.js`
- **Testimonials:** `src/data/testimonials.js` (leave empty until real ones are approved)

Anything marked `[DEMO]` in the data files is a placeholder and must be replaced with
developer-approved content before this goes live. No prices, approvals, possession
dates, or statistics have been invented anywhere in this project.

## Admin demo panel

Route: `/admin/login`
Demo credentials: `admin@demo.local` / `demo1234`

This is a **frontend-only demo** — inquiries are stored in the browser's
localStorage, not a real database. `src/services/api.js` sketches out what a
real backend integration would look like.

## Routes

`/`, `/about`, `/projects`, `/projects/:slug`, `/development`, `/master-plan`,
`/gallery`, `/investment`, `/contact`, `/faq`, `/news`, `/admin/login`,
`/admin/dashboard`, `/admin/projects`, `/admin/inquiries`, `/admin/settings`
