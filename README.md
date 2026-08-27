# Property Comfort — Property Showcase Prototype

A small demo built for a 5-minute walkthrough with the owner of Property Comfort
Real Estate Global Ltd. It shows the journey: **find a property → view details →
enquire straight into WhatsApp**, using their real branding and one real
listing pulled from their Instagram flyers.

No backend, no database, no auth — on purpose. See "What this deliberately
skips" below.

## Run it

You need Node.js 18+ installed.

```bash
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`). That's it.

To build a static version you could deploy (e.g. to Netlify/Vercel/GitHub Pages):

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

`npm run build` outputs static files to `dist/` — upload that folder anywhere
that serves static files.

## What's real vs. placeholder

- **Real:** company name, RC number, tagline, phone numbers, email, address,
  services, "why choose us" points, and the Champions Luxury Estate land
  listing — all taken directly from Property Comfort's own flyers.
- **Placeholder (clearly labeled, never invented):** the "More properties
  available" tile in the Properties page. It says exactly that, with a
  WhatsApp button to ask for the current list — no fake listings.

All of this lives in one file: `src/data/business.js`. To add a real property
once you have another flyer, add an object to the `properties` array there —
nothing else needs to change, the grid/detail page/enquiry dropdown all read
from it automatically.

## How the "wow" moment works

Every WhatsApp button (property card → detail page → enquiry form → contact
page) builds a `wa.me` link with a pre-filled message, e.g.:

> Hello Property Comfort, I am interested in the Champions Luxury Estate —
> Serviced Land in Amu Oloba, Orimerumu, Olowotedo Bus-Stop, Ogun State. I
> would like to get more information and possibly book an inspection.

Clicking it opens WhatsApp (app on mobile, web.whatsapp.com on desktop) with
that message ready to send. No server needed — that logic is in
`src/utils/whatsapp.js`.

## Project structure

```
src/
  data/business.js        # single source of truth: company + properties
  utils/whatsapp.js        # builds pre-filled wa.me links
  components/              # Header, Hero, PropertyCard, EnquiryForm, MapEmbed, etc.
  pages/                   # Home, Properties, PropertyDetail, Contact
  App.jsx                  # simple state-based page switch (no router needed)
  App.css                  # all styling — navy/orange brand tokens at the top
public/images/              # the two real flyer images used in the demo
```

## What this deliberately skips (per the brief)

No auth, no admin dashboard, no database, no payments, no real booking
engine, no CMS. If the owner likes the concept, those are the paid
implementation phase — this is the sales demo.

## What I'd extend first (in order)

1. **More real properties.** Get 2–4 more flyers from Instagram and drop them
   into `business.js`. This is the highest-leverage next step — the whole
   pitch is stronger with a real catalogue instead of one listing.
2. **A tiny backend for enquiries.** Right now "Send Enquiry" only opens
   WhatsApp — nothing is logged anywhere. A minimal serverless function (or
   even a Google Sheet via a form webhook) that also records name/phone/
   property would let the owner see enquiries even if a customer doesn't
   follow through on WhatsApp.
3. **Real photos over flyer graphics.** The flyer images work for a demo, but
   for the real site you'd want 3–5 actual photos per property (exterior,
   interior, street/access) — this is where "premium but not excessive"
   actually gets won or lost.
4. **Deploy it to a real URL.** `npm run build` + a static host (Netlify/
   Vercel, free tier) turns this from "a thing on my laptop" into a link you
   can text the owner — makes the demo land harder.
5. **Basic property filters** (type, location, price range) once there are
   enough listings that a flat grid stops being enough — not needed at 1–5
   properties.
6. **Simple analytics** (e.g. Plausible or GA) to show the owner *how many*
   people clicked through to WhatsApp — turns "I think this helps" into a
   number, which is a strong follow-up pitch for the paid build.

