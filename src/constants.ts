// ── Profile ──

export const PROFILE = {
  role: 'ENTREPRENEUR | INVESTOR',
  name: 'Kerman Kohli',
  bio: [
    'Started coding at the age of 12. Learned maths through counting coins.',
    'Love operating at the intersection of technology and markets. Outside',
    'of work I have many interests and hobbies. Currently run ',
    { text: 'Routemesh', url: 'https://routeme.sh' },
    ' and ',
    { text: 'Silicon Frontier', url: 'https://www.siliconfrontier.com' },
    '.',
  ] as (string | { text: string; url: string })[],
}

// ── Ticker ──

export const TICKER_ITEMS = [
  'LOCATION: $NY 🇺🇸',
  '|',
  'HOMETOWN: $NZ 🇳🇿',
  '|',
  'PREVIOUSLY: $SYD 🇦🇺',
  '|',
  'BORN: $CHD 🇮🇳',
  '|',
]

// ── Social channels ──

export interface Channel {
  name: string
  url: string
  iconKey: string
}

export const CHANNELS: Channel[] = [
  { name: 'Twitter / X', url: 'https://x.com/kermankohli', iconKey: 'x' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kermankohli', iconKey: 'linkedin' },
  { name: 'Substack', url: 'https://kermankohli.substack.com', iconKey: 'substack' },
  { name: 'Bloomberg (@kerman)', url: 'https://www.bloomberg.com', iconKey: 'bloomberg' },
  { name: 'YouTube (DeFi Weekly)', url: 'https://www.youtube.com/@DeFiWeekly', iconKey: 'youtube' },
  { name: 'Medium', url: 'https://kermankohli.medium.com', iconKey: 'medium' },
  { name: 'Flickr', url: 'https://www.flickr.com/people/kermankohli', iconKey: 'flickr' },
  { name: 'GitHub', url: 'https://github.com/kermankohli', iconKey: 'github' },
  { name: 'Trakt', url: 'https://trakt.tv/users/kermankohli', iconKey: 'trakt' },
  { name: 'SoundCloud', url: 'https://soundcloud.com/itskermn', iconKey: 'soundcloud' },
  { name: 'Goodreads', url: 'https://www.goodreads.com/kerman', iconKey: 'goodreads' },
]

// ── Projects & companies ──

export interface Project {
  name: string
  url?: string
}

export const PROJECTS: Project[] = [
  { name: 'Routemesh', url: 'https://routeme.sh' },
  { name: 'Silicon Frontier', url: 'https://www.siliconfrontier.com' },
  { name: 'Invisible' },
  { name: '0xArc' },
  { name: 'ARCX' },
  { name: '$kerman' },
  { name: '8x' },
  { name: 'Helis' },
  { name: 'The Homework App' },
  { name: 'Text Enlarger' },
]

// ── Investments ──

export interface Investment {
  name: string
  url?: string
}

export const INVESTMENTS: Investment[] = [
  { name: 'Rabbithole' },
  { name: 'Sablier', url: 'https://sablier.com' },
  { name: 'Ceramic (3Box Labs)' },
  { name: 'Perp Finance' },
  { name: 'Salt Finance' },
  { name: 'Liquify' },
]

// ── Awards ──

export const AWARDS: string[] = [
  'Realise the Dream',
  "YES Dragon's Den",
  "Primary School Rider's Cup",
]

// ── Map places ──
// One source of truth — add a place here and the map + stats update automatically.
// `country` must match the name in world-atlas/countries-50m for highlighting to work.

export type PlaceType = 'lived' | 'visited'

export interface Place {
  city: string
  country: string
  coordinates: [number, number] // [lng, lat]
  type: PlaceType
}

export const PLACES: Place[] = [
  // ── Lived ──
  { city: 'Auckland',      country: 'New Zealand',              coordinates: [174.76, -36.85], type: 'lived' },
  { city: 'Wellington',    country: 'New Zealand',              coordinates: [174.78, -41.29], type: 'lived' },
  { city: 'Sydney',        country: 'Australia',                coordinates: [151.21, -33.87], type: 'lived' },
  { city: 'New York',      country: 'United States of America', coordinates: [-74.01,  40.71], type: 'lived' },
  { city: 'Chandigarh',    country: 'India',                    coordinates: [76.78,  30.73], type: 'lived' },

  // ── Visited ──
  { city: 'Singapore',     country: 'Singapore',                coordinates: [103.82,  1.35], type: 'visited' },
  { city: 'Bangkok',       country: 'Thailand',                 coordinates: [100.50, 13.75], type: 'visited' },
  { city: 'Tokyo',         country: 'Japan',                    coordinates: [139.69, 35.69], type: 'visited' },
  { city: 'Denver',        country: 'United States of America', coordinates: [-105.0,  39.74], type: 'visited' },
  { city: 'Los Angeles',   country: 'United States of America', coordinates: [-118.24, 34.05], type: 'visited' },
  { city: 'Las Vegas',     country: 'United States of America', coordinates: [-115.14, 36.17], type: 'visited' },
  { city: 'Washington DC', country: 'United States of America', coordinates: [-77.04,  38.90], type: 'visited' },
  { city: 'New Jersey',    country: 'United States of America', coordinates: [-74.40,  40.00], type: 'visited' },
  { city: 'Texas',         country: 'United States of America', coordinates: [-97.74,  30.27], type: 'visited' },
  { city: 'New Delhi',     country: 'India',                    coordinates: [77.21,  28.61], type: 'visited' },
  { city: 'Jaipur',        country: 'India',                    coordinates: [75.79,  26.91], type: 'visited' },
  { city: 'Berlin',        country: 'Germany',                  coordinates: [13.40,  52.52], type: 'visited' },
  { city: 'Paris',         country: 'France',                   coordinates: [2.35,   48.86], type: 'visited' },
  { city: 'Mykonos',       country: 'Greece',                   coordinates: [25.35,  37.45], type: 'visited' },
  { city: 'Barcelona',     country: 'Spain',                    coordinates: [2.17,   41.39], type: 'visited' },
  { city: 'Mexico City',   country: 'Mexico',                   coordinates: [-99.13, 19.43], type: 'visited' },
  { city: 'Monterrey',     country: 'Mexico',                   coordinates: [-100.31, 25.69], type: 'visited' },
  { city: 'London',        country: 'United Kingdom',           coordinates: [-0.13,  51.51], type: 'visited' },
  { city: 'Dubai',         country: 'United Arab Emirates',     coordinates: [55.27,  25.20], type: 'visited' },
  { city: 'Montreal',      country: 'Canada',                   coordinates: [-73.57, 45.50], type: 'visited' },
  { city: 'Shanghai',      country: 'China',                    coordinates: [121.47, 31.23], type: 'visited' },
  { city: 'Shenzhen',      country: 'China',                    coordinates: [114.06, 22.54], type: 'visited' },
  { city: 'Hong Kong',     country: 'China',                    coordinates: [114.17, 22.32], type: 'visited' },
  { city: 'Ubud',          country: 'Indonesia',                coordinates: [115.26, -8.51], type: 'visited' },
  { city: 'Uluwatu',       country: 'Indonesia',                coordinates: [115.09, -8.83], type: 'visited' },
  { city: 'Fiji',          country: 'Fiji',                     coordinates: [178.07, -18.14], type: 'visited' },
]

// ── Country → Continent mapping ──
// Add any new country here when you add a new place.
const COUNTRY_TO_CONTINENT: Record<string, string> = {
  'New Zealand':              'Oceania',
  'Australia':                'Oceania',
  'United States of America': 'North America',
  'India':                    'Asia',
  'Singapore':                'Asia',
  'Thailand':                 'Asia',
  'Japan':                    'Asia',
  'Germany':                  'Europe',
  'France':                   'Europe',
  'Greece':                   'Europe',
  'Spain':                    'Europe',
  'Mexico':                   'North America',
  'United Kingdom':           'Europe',
  'United Arab Emirates':     'Asia',
  'Canada':                   'North America',
  'China':                    'Asia',
  'Indonesia':                'Oceania',
  'Fiji':                     'Oceania',
}

// ── Derived (no need to edit these) ──

export const LIVED_COUNTRIES: string[] = [...new Set(
  PLACES.filter((p) => p.type === 'lived').map((p) => p.country),
)]

export const VISITED_COUNTRIES: string[] = [...new Set(
  PLACES.filter((p) => p.type === 'visited').map((p) => p.country),
)]

export const continentOf = (country: string) => COUNTRY_TO_CONTINENT[country] ?? 'Unknown'

const LIVED_CONTINENTS = [...new Set(LIVED_COUNTRIES.map(continentOf))].filter((c) => c !== 'Unknown')
const VISITED_CONTINENTS = [...new Set(VISITED_COUNTRIES.map(continentOf))].filter((c) => c !== 'Unknown')
const ALL_CONTINENTS = [...new Set([...LIVED_CONTINENTS, ...VISITED_CONTINENTS])]

// Total recognised UN member states (used for percentage)
const TOTAL_COUNTRIES = 193
// Total continents (used for percentage)
const TOTAL_CONTINENTS = 7

const pct = (n: number, total: number) => Math.round((n / total) * 100)

export const COUNTRY_STATS = {
  lived: LIVED_COUNTRIES.length,
  visited: VISITED_COUNTRIES.length,
  cities: PLACES.length,
  livedPct: pct(LIVED_COUNTRIES.length, TOTAL_COUNTRIES),
  visitedPct: pct(VISITED_COUNTRIES.length, TOTAL_COUNTRIES),
  totalPct: pct(new Set([...LIVED_COUNTRIES, ...VISITED_COUNTRIES]).size, TOTAL_COUNTRIES),
  livedContinents: LIVED_CONTINENTS.length,
  visitedContinents: VISITED_CONTINENTS.length,
  totalContinents: ALL_CONTINENTS.length,
  continentsPct: pct(ALL_CONTINENTS.length, TOTAL_CONTINENTS),
  continentList: ALL_CONTINENTS,
}
