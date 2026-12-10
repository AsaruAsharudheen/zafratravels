# ZAFRAH TOUR & TRAVELS — Static Website

Premium, SEO-optimized static frontend website for **ZAFRAH TOUR & TRAVELS** built with **Next.js (App Router + Static Export)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **React Hook Form**, and **Lucide React**.

> **Frontend Only:** No backend, database, authentication, or server-side APIs. Enquiries prepare client-side summaries and connect directly via WhatsApp, Click-to-Call, and Email.

---

## Brand Identity & Typography

- **Colors:** Navy Blue `#06458A`, Royal Blue `#0876D9`, Electric Blue `#009FE8`, Cyan `#20B9E8`, White `#FFFFFF`, Light Surface `#F5F9FD`, Dark Ink `#102B4E`
- **Font:** Google Font `Outfit` (`400`, `500`, `600`, `700`, `800`) via `next/font/google`
- **Logo Files:** Located in `public/logo/` (`zafrah-logo.png`, `zafrah-logo-white.png`).

---

## Editing Content & Prices

All static content and prices are managed directly in `data/`:

- `data/packages.ts` — Edit `priceAed`, `priceUsd`, `inclusions`, `exclusions`, and `itinerary`
- `data/destinations.ts` — Edit all 12 destinations, highlights, flight times, and SEO copy
- `data/services.ts` — Edit the 10 core travel services
- `data/blog.ts` — Add or edit travel articles
- `data/faqs.ts` & `data/testimonials.ts` — Edit FAQs and client stories
- `lib/utils.ts` — Update `CONTACT_INFO` (phone number, WhatsApp number, email, Dubai address) and `SITE_URL`

---

## Local Development & Static Build

```bash
npm install
npm run dev      # Start development server at http://localhost:3000
npm run lint     # Run ESLint checks
npm run build    # Generates static HTML/CSS/JS output in /out
```

Deploy the generated `/out` directory directly to Vercel, Netlify, Cloudflare Pages, AWS S3, or any static web host.
