# Sankalpa 🪔

**Verified purohits for every ceremony.** A two-sided marketplace connecting Hindu devotees with credential-verified priests (purohits) for ceremonies — in person across the US and India, or virtually across timezones.

> *Sankalpa* — the declaration of name, gotra, place, and intent that opens every Hindu ceremony.

## Current status

Interactive UI prototype (single React component). No backend yet — all data is in-memory demo data.

### What's in the prototype

- **Auth flow** — role selection (Devotee / Purohit), phone + OTP (India-first pattern), Google/Apple options, purohit verification onboarding
- **Region-aware experience** — simulated geolocation switches between US ($, card, shipped samagri kits) and India (₹, UPI, same-day kit delivery)
- **Devotee side** — ceremony browse with pooja vidhanam details, verified priest cards (no star ratings — trust via credentials, ceremonies performed, repeat families), 4-step booking wizard (ceremony & mode → date & muhurtham → sankalpa details → samagri & review)
- **Purohit side** — request inbox with accept/decline, dual-timezone display (IST + devotee's local time) for virtual poojas, schedule, earnings, profile & verification status
- **Live theming** — 4 palettes (Marigold dusk, Kumkum & haldi, Peacock & sandalwood, Agni night) switchable at runtime; theme-colored rangoli background pattern and welcome mandala

### Ceremonies included

Satyanarayana Vratam · Gruhapravesham · Ganapathi Homam · Annaprashana · Upanayanam · Vivaham (Wedding) — each with a general vidhanam outline (exact vidhi varies by sampradaya; the purohit guides).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173. Requires Node.js 18+.

## Stack

- [Vite](https://vitejs.dev/) + React 18
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- [lucide-react](https://lucide.dev/) icons
- Fonts: Rozha One (display) + Karla (body), loaded from Google Fonts

## Roadmap (product)

- [ ] Concierge pilot learnings → refine booking flow
- [ ] Backend: auth, bookings, priest profiles (likely Next.js/Supabase or similar)
- [ ] Payments: Stripe (US) / Razorpay + UPI (India); escrow-style dakshina release
- [ ] WhatsApp notifications for priests and families
- [ ] Panchangam API integration for auspicious-date suggestions
- [ ] Samagri checklists mapped to vidhanam steps; kit fulfillment
- [ ] More ceremonies: Namakaranam, Seemantham, Shashti Poorthi, …

## License

Private — all rights reserved (for now).
