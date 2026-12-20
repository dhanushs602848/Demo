/**
 * White-label configuration for Kaveri Kitchen & Roastery.
 * Swap client branding, contact details, hours, copy, and imagery here
 * to adapt this template for any restaurant, café, or bakery in under 20 minutes.
 */
export const restaurantConfig = {
  brand: {
    name: 'Kaveri Kitchen & Roastery',
    shortName: 'Kaveri',
    monogram: 'K',
    descriptor: 'Kitchen & Roastery',
    tagline: 'Chikmagalur single-origin roasts & wood-fired Indian plates in the heart of Indiranagar.',
    neighborhood: 'Indiranagar, Bengaluru',
    studioCredit: {
      studioName: 'MUNNADI Digital Studio',
      note: 'Concept hospitality showcase built by MUNNADI Digital Studio — designed for local restaurants, cafés, and bakeries.',
    },
  },

  contact: {
    phoneDisplay: '+91 80 4123 8900',
    phoneHref: 'tel:+918041238900',
    // International format without '+' or spaces for wa.me links
    whatsappNumber: '918041238900',
    email: 'hello@kaverikitchen.demo',
    instagramHandle: '@kaverikitchen.blr',
    instagramUrl: 'https://instagram.com',
  },

  location: {
    addressLine1: '742, 12th Main Road, HAL 2nd Stage',
    addressLine2: 'Indiranagar, Bengaluru, Karnataka 560038',
    landmark: 'Opposite the Rain Tree Courtyard, near 100 Feet Road',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=12th+Main+Road+HAL+2nd+Stage+Indiranagar+Bengaluru+560038',
  },

  hours: {
    dailyBadge: 'Open Daily · 8:00 AM – 11:00 PM',
    kitchenNote: 'Breakfast pours from 8:00 AM · Wood-fired oven runs 12:00 PM – 10:30 PM',
    schedule: [
      { days: 'Mon – Thu', time: '8:00 AM – 11:00 PM' },
      { days: 'Fri – Sun', time: '8:00 AM – 11:30 PM' },
    ],
  },

  navLinks: [
    { label: 'Menu', href: '#menu' },
    { label: 'Story', href: '#story' },
    { label: 'Ambiance', href: '#ambiance' },
    { label: 'Visit Us', href: '#visit' },
  ],

  hero: {
    eyebrow: 'Indiranagar · 12th Main',
    headline: 'Slow-Roasted Mornings, Wood-Fired Evenings.',
    subheadline:
      'Estate-grown Chikmagalur coffee, stone-ground chutneys, and wood-fired coastal & Deccan plates served under a sunlit neem courtyard.',
    primaryCta: 'Explore Menu',
    secondaryCta: 'Book via WhatsApp',
    image:
      'https://images.unsplash.com/photo-1561522983-385a76fbb4cb?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Barista pouring silky microfoam latte art into a ceramic cup at Kaveri Kitchen & Roastery',
    floatingCaptionTitle: 'Morning Roast & Brunch',
    floatingCaptionSubtitle: 'Ratnagiri Estate AA · Pour-overs & Filter Kaapi',
    trustPoints: [
      'Single-Origin Chikmagalur Roasts',
      'Wood-Fired Kitchen',
      'Pet-Friendly Courtyard',
    ],
  },

  menu: {
    eyebrow: 'Fresh From Our Roastery & Hearth',
    title: 'Crafted for Slow Sipping & Shared Plates',
    subtitle:
      'All prices in INR (₹). Filter by course or switch to Pure Veg—tap any dish to build a takeaway bag or send an enquiry directly on WhatsApp.',
  },

  story: {
    eyebrow: 'Our Kitchen & Philosophy',
    title: 'Rooted in the Kaveri basin, roasted fresh in Bengaluru.',
    ambianceEyebrow: 'Ambiance & Space',
    ambianceTitle: 'Inside the 12th Main Courtyard',
    ambianceSubtitle: 'Shaded outdoor tables · Espresso bar · Evening hearth',
    paragraphs: [
      'Born from a shared love for shade-grown Karnataka coffee and unhurried neighbourhood dining, Kaveri Kitchen & Roastery brings together small-lot roasts from Chikmagalur with a seasonal Indian bistro menu.',
      'Every morning starts with brass-filter decoctions, cultured white butter, and sourdough fermented in-house. By noon, our terracotta wood-fired oven takes over—blistering Malabar parottas, smoky charred vegetables, and coastal spice-rubbed small plates.',
    ],
    highlights: [
      {
        id: 'coffee',
        icon: 'Coffee',
        title: 'Single-Origin Chikmagalur Coffee',
        description:
          'Small-batch Arabica from Bababudangiri and Ratnagiri estates, roasted weekly for pour-overs, espresso, and classic brass-davarah filter kaapi.',
      },
      {
        id: 'wood-fired',
        icon: 'Flame',
        title: 'Wood-Fired Kitchen',
        description:
          'Tamarind and coffee-wood embers power our stone hearth—giving flatbreads, heirloom vegetables, and coastal grills an unmistakable smoky warmth.',
      },
      {
        id: 'courtyard',
        icon: 'Trees',
        title: 'Pet-Friendly Courtyard',
        description:
          'Shaded outdoor tables under old Bengaluru canopy trees with fresh water bowls, pup-friendly treats, and relaxed weekend brunch energy.',
      },
    ],
    gallery: [
      {
        id: 'courtyard-dining',
        title: 'Sunlit Courtyard Seating',
        subtitle: 'Warm timber tables & lush greenery',
        src: 'https://plus.unsplash.com/premium_photo-1664970900025-1e3099ca757a?auto=format&fit=crop&w=1000&q=80',
        alt: 'Bright sunlit café courtyard and window seating at Kaveri Kitchen & Roastery',
      },
      {
        id: 'roastery-bar',
        title: 'The Roastery & Espresso Bar',
        subtitle: 'Manual brews & slow filter pours',
        src: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=1000&q=80',
        alt: 'Artisanal ceramic cups of freshly brewed specialty coffee',
      },
      {
        id: 'indian-plates',
        title: 'Regional Plates & Curries',
        subtitle: 'Freshly ground masalas & heirloom grains',
        src: 'https://plus.unsplash.com/premium_photo-1675727579542-ad785e1cee41?auto=format&fit=crop&w=1000&q=80',
        alt: 'Vibrant spread of contemporary Indian dishes served in stoneware bowls',
      },
      {
        id: 'evening-bistro',
        title: 'Intimate Evening Dining',
        subtitle: 'Soft amber lighting after dusk',
        src: 'https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?auto=format&fit=crop&w=1000&q=80',
        alt: 'Warm evening dining room interior with wood and brass accents',
      },
    ],
  },

  reservation: {
    eyebrow: 'Table Reservations',
    title: 'Reserve Your Table in Seconds',
    subtitle:
      'No waiting on hold. Fill in your preferences below and confirm directly with our Indiranagar host desk via WhatsApp.',
    highlights: [
      'Intimate tables for 2, courtyard booths, and groups of 10+',
      'Instant host confirmation via WhatsApp during café hours',
    ],
    timeSlots: [
      '08:30 AM (Breakfast)',
      '10:00 AM (Morning Coffee)',
      '12:30 PM (Lunch)',
      '02:00 PM (Late Lunch)',
      '05:00 PM (Evening Roastery)',
      '07:30 PM (Dinner — Early)',
      '09:00 PM (Dinner — Late)',
    ],
    partySizes: ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests', '6 Guests', '7 Guests', '8 Guests', '9 Guests', '10+ Guests'],
  },
}
