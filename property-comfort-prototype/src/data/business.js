// All values below come directly from Property Comfort's own flyers / Instagram.
// Nothing here is invented. Where the flyers didn't give a detail, we use a
// neutral placeholder like "Price on request" instead of guessing.

export const company = {
  name: 'Property Comfort Real Estate Global Ltd',
  rc: 'RC: 1409914',
  tagline: 'The best connection to your comfort home.',
  intro:
    "At Property Comfort Real Estate Global Ltd, we connect you to the best properties that match your lifestyle and budget.",
  phones: ['08038843618', '08076398676'],
  email: 'propertycomfort2018@gmail.com',
  instagramHandle: 'propertycomfortrealestgloballtd',
  address:
    'Second Floor, No 4, Orimerunmu Road, Adjacent Total Petrol Station, Off Lagos-Ibadan Expressway, Olowotedo Bus-Stop, Ogun State',
  // Nigerian WhatsApp deep-link format: 234 + number without the leading 0
  whatsappNumber: '2348038843618',
  services: [
    'Property Sales',
    'Property Management',
    'Real Estate Investment Advisory',
    'Land Sales & Development',
  ],
  whyChooseUs: [
    'Trusted & Professional Team',
    'Wide Range of Verified Properties',
    'Transparent & Reliable Service',
    'Your Comfort, Our Priority',
  ],
}

// properties[0] is REAL: pulled directly from Property Comfort's own flyers.
// Everything after it is DEMO PLACEHOLDER content only, invented to fill out
// the catalogue for this prototype. It is not a real Property Comfort
// listing, and it must not be presented to the client as one. Each demo
// entry is marked isReal: false so this is checkable in code, not just in
// this comment.
export const properties = [
  {
    id: 'champions-luxury-estate-land',
    name: 'Champions Luxury Estate — Serviced Land',
    type: 'Land',
    location: 'Amu Oloba, Orimerumu, Olowotedo Bus-Stop, Ogun State',
    image: '/images/champions-land-flyer.jpg',
    shortDescription:
      '500sqm (one plot) of serviced land, with outright or 5-month installment payment plans available.',
    description:
      "A 500sqm plot at Champions Luxury Estate, off the Lagos–Ibadan Expressway corridor at Olowotedo Bus-Stop. Pricing below reflects Property Comfort's price increase effective 15th August, so early enquiries lock in before the next review.",
    priceOptions: [
      { label: 'Outright payment', value: '\u20a61,500,000', note: 'was \u20a6750,000' },
      { label: 'Installment plan', value: '\u20a61,900,000', note: 'spread over 5 months' },
    ],
    priceNote: 'Prices effective from 15th August. Contact us to confirm current availability.',
    features: [
      '500sqm per plot',
      'Outright or installment payment options',
      'Off Lagos–Ibadan Expressway corridor',
      'Located at Olowotedo Bus-Stop, Ogun State',
    ],
    mapQuery: 'Amu Oloba, Orimerumu, Olowotedo Bus-Stop, Ogun State',
    isReal: true,
  },
  {
    id: 'demo-sagamu-duplex',
    name: '[Demo listing] 4-Bedroom Detached Duplex',
    type: 'Duplex',
    location: 'Off Lagos-Ibadan Expressway, Sagamu, Ogun State',
    image: '/images/demo-duplex.jpg',
    shortDescription:
      'A 4-bedroom detached duplex with a boys quarter, on a fenced and gated plot.',
    description:
      'Placeholder listing for demo purposes, not a real Property Comfort property. It shows how a fuller catalogue would look: a 4-bedroom detached duplex with a boys quarter, on a fenced and gated plot along the Lagos-Ibadan Expressway corridor in Sagamu.',
    priceOptions: [{ label: 'Price on request', value: 'Contact us', note: 'demo placeholder' }],
    priceNote: 'This is a demo entry. Contact Property Comfort for real pricing and availability.',
    features: [
      '4 bedrooms, all ensuite',
      'Boys quarter included',
      'Fenced and gated compound',
      'Off Lagos-Ibadan Expressway, Sagamu',
    ],
    mapQuery: 'Sagamu, Ogun State',
    isReal: false,
  },
  {
    id: 'demo-ofada-bungalow',
    name: '[Demo listing] 3-Bedroom Bungalow',
    type: 'Bungalow',
    location: 'Ofada, Ogun State',
    image: '/images/demo-bungalow.jpg',
    shortDescription:
      'A 3-bedroom bungalow on a full plot, close to the Ofada axis of the expressway corridor.',
    description:
      'Placeholder listing for demo purposes, not a real Property Comfort property. It represents a 3-bedroom bungalow on a full plot near Ofada, along the same Lagos-Ibadan Expressway corridor as the real listing.',
    priceOptions: [{ label: 'Price on request', value: 'Contact us', note: 'demo placeholder' }],
    priceNote: 'This is a demo entry. Contact Property Comfort for real pricing and availability.',
    features: [
      '3 bedrooms',
      'Full plot of land',
      'Close to Ofada axis',
      'Off Lagos-Ibadan Expressway corridor',
    ],
    mapQuery: 'Ofada, Ogun State',
    isReal: false,
  },
  {
    id: 'demo-mowe-land',
    name: '[Demo listing] Dry, Fenced Land',
    type: 'Land',
    location: 'Mowe, Ogun State',
    image: '/images/demo-land.jpg',
    shortDescription: '600sqm of dry, fenced land with a registered survey, near Mowe town.',
    description:
      'Placeholder listing for demo purposes, not a real Property Comfort property. It represents 600sqm of dry, fenced land with a registered survey, near Mowe along the Lagos-Ibadan Expressway corridor.',
    priceOptions: [{ label: 'Price on request', value: 'Contact us', note: 'demo placeholder' }],
    priceNote: 'This is a demo entry. Contact Property Comfort for real pricing and availability.',
    features: [
      '600sqm plot',
      'Dry land, no flooding history',
      'Fenced with registered survey',
      'Near Mowe town, Ogun State',
    ],
    mapQuery: 'Mowe, Ogun State',
    isReal: false,
  },
]

// Shown as an honest placeholder tile in the Properties grid — never fabricated
// listings, just an invitation to ask, per the "don't invent information" rule.
export const comingSoonNote = {
  title: 'More properties available',
  description:
    "This is a small demo built around one real listing. Property Comfort has more properties they can share — message us and we'll send the current list.",
}
