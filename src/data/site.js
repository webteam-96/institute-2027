/**
 * The event, and the navigation, in one place.
 *
 * Everything marked "to be announced" is genuinely unconfirmed — the committee
 * has not appointed it yet. Nothing here is invented to fill a gap.
 */
export const event = {
  name: 'Rotary Institute 2027',
  place: 'Goa',
  theme: 'Celebrate Leadership & Service',
  zones: 'Zones 4, 5, 6, 7 & 8',
  dates: '26 · 27 · 28 November 2027',
  preDates: '23 – 25 November 2027',
  venue: 'Prithvi Convention Centre ONGC - Goa',
  // The seminars (GELS & GNLS and the Pre-Institute seminars) are held in the
  // campus's management development facility, not the convention hall (see /venue).
  seminarVenue: 'Aakash – Management Development Facility (MDF), ONGC - Goa',
  address: 'Kital, Canaguinim, Goa 403723',
  email: 'support@rotaryinstitute2027.com',
  // Where every "Register" button goes: the separate registration site.
  registerUrl: 'https://rotaryinstitute27-28.rizones45678.org/',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Institute', to: '/about' },
  { label: 'GELS & GNLS', to: '/gels-gnls' },
  { label: 'TRF Events', to: '/trf-events' },
  { label: 'Adjunct Seminars', to: '/adjunct-seminars' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Committee', to: '/committee' },
  { label: 'Hotels', to: '/hotels' },
  { label: 'Venue', to: '/venue' },
  { label: 'Registration Details', to: '/registration' },
]

export const social = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/rotary-international' },
  { label: 'Instagram', href: 'https://www.instagram.com/rotaryinternational' },
]

/**
 * The programme as the organising committee gave it. A time appears only where
 * one was given — the blank days are blank on purpose.
 */
/**
 * The programme, in the three components the organisers run it as: the
 * Institute itself, the two governors' learning seminars, and the adjunct
 * seminars that fill the day between them.
 *
 * Session times follow the shape of Rotary Institute 2025 (rotaryinstitute2025.com),
 * mapped onto the 2027 dates: the seminars run the three days before the
 * Institute, and the adjunct seminars sit on the last of them. They are
 * indicative until the committee confirms the final timings, which is what the
 * note on the schedule page says.
 */
export const programme = [
  {
    id: 'institute',
    number: '01',
    short: 'Rotary Institute 2027',
    name: 'Rotary Institute 2027',
    dates: '26 · 27 · 28 November 2027',
    days: [
      {
        day: '26',
        weekday: 'Friday',
        slots: [
          { time: '12.30 pm – 6.30 pm', name: 'Inaugural and plenary session' },
          { time: '7.00 pm – 10.00 pm', name: 'Dinner and entertainment' },
        ],
      },
      {
        day: '27',
        weekday: 'Saturday',
        slots: [
          { time: '9.30 am – 5.00 pm', name: 'Plenary session' },
          { time: '7.00 pm – 10.00 pm', name: 'Dinner and entertainment' },
        ],
      },
      {
        day: '28',
        weekday: 'Sunday',
        slots: [{ time: '9.30 am – 1.00 pm', name: 'Plenary session and valedictory' }],
      },
    ],
  },
  {
    id: 'gels-gnls',
    number: '02',
    short: 'GELS & GNLS',
    name: 'Governors Elect Learning Seminar (GELS) & Governors Nominee Learning Seminar (GNLS)',
    dates: '23 · 24 · 25 November 2027',
    days: [
      {
        day: '23',
        weekday: 'Tuesday',
        slots: [
          { time: '12.30 pm – 2.00 pm', name: 'Registration and lunch' },
          { time: '3.00 pm – 6.00 pm', name: 'GELS and GNLS opening session with partners' },
          { time: '5.00 pm – 7.00 pm', name: 'Partner’s programme' },
          { time: '7.00 pm – 10.00 pm', name: 'Fellowship and dinner' },
        ],
      },
      {
        day: '24',
        weekday: 'Wednesday',
        slots: [
          { time: '9.30 am – 5.00 pm', name: 'Learning seminars' },
          { time: '7.30 pm – 10.00 pm', name: 'Fellowship dinner with entertainment' },
        ],
      },
      {
        day: '25',
        weekday: 'Thursday',
        slots: [{ time: '9.30 am – 4.30 pm', name: 'Closing learning seminar and graduation' }],
      },
    ],
  },
  {
    id: 'pre-institute',
    number: '03',
    short: 'Pre-Institute (Adjunct) Seminars',
    name: 'Pre-Institute (Adjunct) Seminars',
    dates: '25 November 2027',
    days: [
      {
        day: '25',
        weekday: 'Thursday',
        slots: [
          { time: '10.00 am – 5.00 pm', name: 'District Learning Facilitators Seminar (DLF)' },
          { time: '10.00 am – 5.00 pm', name: 'Council on Legislation (COL)' },
          { time: '10.00 am – 5.00 pm', name: 'Rotaract Seminar' },
        ],
      },
    ],
  },
]

/**
 * The organising committee, as supplied.
 *
 * The photographs are the ones the committee sent: 764x586, and each shows the
 * officer with their partner, which is how Rotary usually pictures them. The
 * name and role name the officer; the frame is landscape so the second person
 * is not cropped out of the picture.
 */
export const committee = [
  { name: 'Gurjeet S. Sekhon', role: 'Convenor', photo: '/media/committee/gurjeet-sekhon.jpg' },
  { name: 'Basu Dev Golyan', role: 'Co-Convenor', photo: '/media/committee/basu-dev-golyan.jpg' },
  { name: 'J. B. Kamdar', role: 'Chairman', photo: '/media/committee/jb-kamdar.jpg' },
  { name: 'Dr Lenny Da Costa', role: 'Secretary', photo: '/media/committee/lenny-da-costa.jpg' },
]

/**
 * What you can register for, in the three components the programme runs as.
 *
 * The fees are the committee's, exclusive of GST. A row left null renders as
 * "To be announced". The categories, the dates and the seminar names are the
 * same ones `programme` above uses.
 */
export const registration = [
  {
    id: 'institute',
    name: 'Rotary Institute 2027',
    axis: 'Delegate',
    dates: '26 · 27 · 28 November 2027',
    subject: 'Institute%20registration',
    rows: [['Single', '₹20,500 + 18% GST'], ['Couple', '₹33,500 + 18% GST']],
  },
  {
    id: 'gels-gnls',
    name: 'GELS & GNLS',
    expands: 'Governors Elect Learning Seminars & Governors Nominee Learning Seminars',
    axis: 'Seminar',
    dates: '23 – 25 November 2027',
    subject: 'GELS%20and%20GNLS%20registration',
    rows: [['GELS', '₹94,000 + 18% GST'], ['GNLS', '₹94,000 + 18% GST']],
  },
  {
    id: 'adjunct',
    name: 'Adjunct Seminars',
    axis: 'Seminar',
    dates: '25 November 2027',
    subject: 'Adjunct%20Seminars%20registration',
    rows: [
      ['DLF Seminar', '₹5,250 + 18% GST'],
      ['COL Seminar', '₹5,250 + 18% GST'],
      ['Rotaract Seminar', '₹2,500 + 18% GST'],
    ],
  },
]

/**
 * The Rotary Foundation events, as supplied by the committee.
 *
 * These sit alongside the Institute rather than inside it — they were taken
 * out of the programme earlier and are given their own page here — so they are
 * their own list rather than a fourth `programme` component. Only what was
 * given: a name, a date and a time each.
 */
export const trfEvents = [
  {
    id: 'trf-dinner',
    name: 'TRF Dinner',
    day: '25',
    weekday: 'Thursday',
    date: '25 November 2027',
    time: '6.00 pm – 9.30 pm',
    fees: [['Delegate', '₹5,500 + 18% GST'], ['Spouse', '₹4,250 + 18% GST']],
  },
  {
    id: 'trf-seminar',
    name: 'TRF Seminar',
    day: '26',
    weekday: 'Friday',
    date: '26 November 2027',
    time: '10.00 am – 1.00 pm',
    fees: [['Delegate', '₹4,250 + 18% GST'], ['Spouse', '₹3,500 + 18% GST']],
  },
]

/**
 * What the schedule page runs through: the three programme components above,
 * and the TRF events as a fourth.
 *
 * The TRF events keep their own list because /trf-events sets them as two dated
 * cards rather than as day and slot rows. Rather than write the same two events
 * out twice, the fourth component is folded out of that list here — change a
 * TRF time in one place and both pages follow.
 */
export const scheduleComponents = [
  ...programme,
  {
    id: 'trf',
    number: '04',
    short: 'TRF Events',
    name: 'TRF Events',
    dates: '25 · 26 November 2027',
    days: trfEvents.map((e) => ({
      day: e.day,
      weekday: e.weekday,
      slots: [{ time: e.time, name: e.name }],
    })),
  },
]

/**
 * The hotels, as named by the committee.
 *
 * Addresses and the official booking pages are from each chain's own site, not
 * from an aggregator. The rates are the committee's, exclusive of GST, which
 * the page adds.
 *
 * Four photographs each, in the same order every time: the property, a room, a
 * view, an amenity. They are the chains' own gallery images — digital.ihg.com,
 * ahstatic.com and media.radissonhotels.net — re-encoded to one 3:2 frame so
 * the slider does not change shape between slides. They are the hotels'
 * copyright, used here with the organisers' say-so; each property should be
 * asked before the site goes public.
 *
 * The distance is honest about what it is. Both beach hotels sit on the same two
 * kilometres of the Cavelossim-Mobor strip, and the road to Canaguinim runs
 * south through Betul, so they share one figure rather than three invented
 * ones that differ by a few hundred metres. It is marked approximate on the
 * page and should be confirmed before the site goes live.
 */
export const hotels = [
  {
    id: 'holiday-inn',
    photos: [
      { src: '/media/hotels/holiday-inn-main.jpg', alt: 'Holiday Inn Resort Goa seen from the air, its pool and the Arabian Sea behind' },
      { src: '/media/hotels/holiday-inn-room.jpg', alt: 'A Premium King room at Holiday Inn Resort Goa' },
      { src: '/media/hotels/holiday-inn-view.jpg', alt: 'Cavelossim beach in front of the resort, loungers under the palms' },
      { src: '/media/hotels/holiday-inn-amenity.jpg', alt: 'The main pool at Holiday Inn Resort Goa' },
    ],
    name: 'Holiday Inn Resort Goa, an IHG Hotel',
    address: 'Mobor Beach, Cavelossim, Salcete, South Goa 403731',
    site: 'https://www.ihg.com/holidayinnresorts/hotels/us/en/goa/goiin/hoteldetail',
    rates: [['Normal', '₹19,000'], ['Twin sharing', '₹11,000']],
  },
  {
    id: 'radisson',
    photos: [
      { src: '/media/hotels/radisson-main.jpg', alt: 'Radisson Blu Resort Goa Cavelossim Beach seen from the air' },
      { src: '/media/hotels/radisson-room.jpg', alt: 'A Premium Room at Radisson Blu Resort Goa Cavelossim Beach' },
      { src: '/media/hotels/radisson-view.jpg', alt: 'Cavelossim beach at sunset' },
      { src: '/media/hotels/radisson-amenity.jpg', alt: 'The pool terrace at Radisson Blu Resort Goa Cavelossim Beach' },
    ],
    name: 'Radisson Blu Resort Goa Cavelossim Beach',
    address: 'Cavelossim Beach, Salcete, South Goa 403731',
    site: 'https://www.radissonhotels.com/en-us/hotels/radisson-blu-resort-goa-cavelossim-beach',
    rates: [['Cost', '₹19,000']],
  },
  {
    // On the venue campus, so it carries its own distance and pin instead of
    // the shared beach-strip figure below.
    id: 'ati-virat',
    photos: [
      { src: '/media/hotels/ati-virat-main.jpg', alt: 'A room at ATI ONGC - Virat' },
    ],
    name: 'ATI ONGC - Virat',
    address: 'IPSEM-ONGC Training Institute, Canaguinim, Kital, Goa 403703',
    distance: '0 km',
    map: 'https://maps.app.goo.gl/q3oYdSYuhghbV1rr9',
    rates: [['Cost', '₹11,000']],
  },
  {
    id: 'caravela',
    photos: [
      { src: '/media/hotels/caravela-main.jpg', alt: 'Caravela Beach Resort seen from the air, its red-roofed wings around the pool' },
      { src: '/media/hotels/caravela-room.jpg', alt: 'A guest room at Caravela Beach Resort with a balcony onto the palms' },
      { src: '/media/hotels/caravela-view.jpg', alt: 'The pool at Caravela Beach Resort, umbrellas and loungers under the palms' },
      { src: '/media/hotels/caravela-amenity.jpg', alt: 'The arched, open-sided restaurant at Caravela Beach Resort' },
    ],
    name: 'Caravela Beach Resort',
    address: 'Varca Beach, Fatrade, Goa 403717',
    distance: 'about 16.2 km by road',
    drive: 'roughly 34 minutes',
    note: 'Only for senior leaders & patrons',
    map: 'https://maps.app.goo.gl/VqBjT5Kz4Doi1zgC8',
  },
]

/** Shared by the beach hotels — see the note above. */
export const hotelDistance = {
  road: 'about 11 km by road',
  drive: 'roughly 25 minutes',
}
