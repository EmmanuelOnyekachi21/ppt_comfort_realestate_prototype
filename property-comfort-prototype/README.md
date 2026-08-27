# Property Comfort, Property Showcase Prototype

A small demo built for a 5-minute walkthrough with the owner of Property Comfort
Real Estate Global Ltd. It shows the journey: **find a property → view details →
enquire straight into WhatsApp**, using their real branding and one real
listing pulled from their Instagram flyers.

No custom backend, no database, no auth, on purpose. The one exception is a
Google Sheet that logs enquiries, see "How enquiries get logged" below. See
"What this deliberately skips" below for everything else.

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

`npm run build` outputs static files to `dist/`. Upload that folder anywhere
that serves static files.

## What's real vs. placeholder

- **Real:** company name, RC number, tagline, phone numbers, email, address,
  services, "why choose us" points, and the Champions Luxury Estate land
  listing, all taken directly from Property Comfort's own flyers.
- **Placeholder (clearly labeled, never invented):** the 3 demo properties in
  `business.js` (marked `isReal: false` and named with a `[Demo listing]`
  prefix) and the "More properties available" tile in the Properties page,
  which has a WhatsApp button to ask for the current list, no fake listings.

All of this lives in one file: `src/data/business.js`. To add a real property
once you have another flyer, add an object to the `properties` array there.
Nothing else needs to change, the grid/detail page/enquiry dropdown all read
from it automatically.

## How the "wow" moment works

Every WhatsApp button (property card → detail page → enquiry form → contact
page) builds a `wa.me` link with a pre-filled message, e.g.:

> Hello Property Comfort, I am interested in the Champions Luxury Estate,
> Serviced Land in Amu Oloba, Orimerumu, Olowotedo Bus-Stop, Ogun State. I
> would like to get more information and possibly book an inspection.

Clicking it opens WhatsApp (app on mobile, web.whatsapp.com on desktop) with
that message ready to send. No server needed for this part, that logic is in
`src/utils/whatsapp.js`.

## How enquiries get logged

Submitting the enquiry form does two things: it opens WhatsApp with a
pre-filled message (as above), and it also sends the same details (name,
phone, property, message, timestamp) to a Google Sheet, so nothing is lost
if the customer never actually sends the WhatsApp message.

This works through a Google Apps Script "web app" deployed on the owner's
own Google account, no paid service involved. The sheet write happens in
the background and never blocks or fails the WhatsApp handoff. That logic
is in `src/utils/enquiryLog.js`.

Tradeoffs worth knowing: the webhook URL is public, so it is a write-only
endpoint anyone with the URL could send rows to, and there is no
deduplication or validation on what gets logged. That is an acceptable risk
for a demo, but worth revisiting before a real launch.

## Project structure

```
src/
  data/business.js        # single source of truth: company + properties
  utils/whatsapp.js        # builds pre-filled wa.me links
  utils/enquiryLog.js      # logs enquiries to a Google Sheet
  components/              # Header, Hero, PropertyCard, EnquiryForm, MapEmbed, etc.
  pages/                   # Home, Properties, PropertyDetail, Contact
  App.jsx                  # simple state-based page switch (no router needed)
  App.css                  # all styling, navy/orange brand tokens at the top
public/images/              # real flyer images plus demo property photos
```

## What this deliberately skips (per the brief)

No auth, no admin dashboard, no database, no payments, no real booking
engine, no CMS. If the owner likes the concept, those are the paid
implementation phase. This is the sales demo.

## What I'd extend first (in order)

1. **More real properties.** Get 2-4 more flyers from Instagram and drop them
   into `business.js`, replacing the demo placeholder listings. This is the
   highest-leverage next step, since the whole pitch is stronger with a real
   catalogue instead of one real listing plus demo filler.
2. ~~A tiny backend for enquiries.~~ Done. "Send Enquiry" now also logs
   name, phone, property, and message to a Google Sheet, so the owner can
   see enquiries even if a customer doesn't follow through on WhatsApp. See
   "How enquiries get logged" above.
3. **Real photos over flyer graphics.** The flyer images and demo stock
   photos work for this prototype, but for the real site you'd want 3-5
   actual photos per property (exterior, interior, street/access). This is
   where "premium but not excessive" actually gets won or lost.
4. **Deploy it to a real URL.** `npm run build` plus a static host (Netlify
   or Vercel, free tier) turns this from "a thing on my laptop" into a link
   you can text the owner, which makes the demo land harder.
5. **Basic property filters** (type, location, price range) once there are
   enough listings that a flat grid stops being enough. Not needed at 1-5
   properties.
6. **Simple analytics** (e.g. Plausible or GA) to show the owner *how many*
   people clicked through to WhatsApp. This turns "I think this helps" into
   a number, which is a strong follow-up pitch for the paid build.
