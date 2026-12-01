/* Demo content for Sagar–Pahar. Places, seasons and rules are real (with sources);
 * hotels, operators, prices and reviews are fictional sample data. */

export const IMG = {
  cox: '/destinations/coxsbazar.jpg',
  stm: '/destinations/saintmartin.jpg',
  sajek: '/destinations/sajek.jpg',
  bandarban: '/destinations/bandarban.jpg',
  sylhet: '/destinations/sylhet.jpg',
  rangamati: '/destinations/rangamati.jpg',
};

/** Date the rules and advisories were last checked against news and official notices. */
export const VERIFIED = '2026-11-29';

export const destinations = [
  {
    slug: 'coxs-bazar',
    name: "Cox's Bazar",
    nameBn: 'কক্সবাজার',
    tagline: "World's longest natural sea beach",
    district: "Cox's Bazar",
    bestSeason: 'November – March',
    heroImage: IMG.cox,
    latitude: 21.4272,
    longitude: 92.0058,
    sortOrder: 1,
    description:
      "A 120 km unbroken sandy shoreline on the Bay of Bengal. Kolatoli, Sugandha and Laboni points are the lively heart of town, while the 80 km Marine Drive runs south past Himchari's waterfall and hills to the quiet coral-stone shore at Inani. Fresh seafood, surfing, paragliding and the Buddhist heritage of Ramu make it Bangladesh's most visited holiday spot.",
    howToReach:
      "Dhaka → Cox's Bazar by AC/non-AC coach (10–11 h), by the Cox's Bazar Express or Parjatak Express train (~9 h), or by air to Cox's Bazar Airport (~1 h).",
    areas: [
      ['Kolatoli Beach', 'Hotel strip with the busiest beach and seafood restaurants.'],
      ['Sugandha Point', 'Central beach access, Burmese market and evening crowds.'],
      ['Laboni Beach', 'Closest beach to town; surf school and beach market.'],
      ['Himchari', 'Hills, a seasonal waterfall and paragliding launch along Marine Drive.'],
      ['Inani Beach', 'Rocky coral-stone shore with clear water, 27 km south.'],
      ['Patuartek', 'Quiet rocky beach at the far end of the Marine Drive ride.'],
      ['Ramu', 'Centuries-old Buddhist monasteries and the reclining Buddha.'],
    ],
  },
  {
    slug: 'saint-martin',
    name: "Saint Martin's Island",
    nameBn: 'সেন্ট মার্টিন',
    tagline: "Bangladesh's only coral island",
    district: "Cox's Bazar (Teknaf)",
    bestSeason: 'November – mid-March (overnight all season)',
    heroImage: IMG.stm,
    latitude: 20.6237,
    longitude: 92.3234,
    sortOrder: 2,
    description:
      'A tiny 8 km² coral island in the Bay of Bengal, known locally as Narikel Jinjira (coconut island). Turquoise water, coconut groves, coral-studded beaches and the tidal islet of Chera Dwip. Tourism is tightly regulated to protect the reef — visits need a travel pass and are allowed only in the winter season.',
    howToReach:
      "Buy the ship ticket from a Tourism Board–approved web portal — it carries your travel pass and QR code — and pay the Tk100 conservation fee. Ships leave from Cox's Bazar (BIWTA jetty, Nuniachhara) in the morning; the trip takes about 6–7 hours each way.",
    areas: [
      ['Jetty Ghat', 'Arrival point, market and most cottages.'],
      ['West Beach', 'Best sunsets and quieter stays.'],
      ['Konapara', 'Fishing village on the south-west shore.'],
      ['Chera Dwip', 'Tidal coral islet at the southern tip — walk over at low tide.'],
      ['Golachipa', 'Narrow neck of the island with coral rocks.'],
    ],
  },
  {
    slug: 'sajek-valley',
    name: 'Sajek Valley',
    nameBn: 'সাজেক ভ্যালি',
    tagline: 'The valley of clouds',
    district: 'Rangamati (via Khagrachhari)',
    bestSeason: 'September – November (clouds in monsoon)',
    heroImage: IMG.sajek,
    latitude: 23.382,
    longitude: 92.2938,
    sortOrder: 3,
    description:
      'A ridge-top village 1,800 ft above sea level in the Chittagong Hill Tracts, where clouds roll through the valleys at sunrise. Colourful cottages line Ruilui Para, Lushai and Tripura communities live in Konglak Para, and the views stretch to the Mizoram hills of India.',
    howToReach:
      'Dhaka → Khagrachhari by bus (7–8 h), then a chander gari (open jeep) via Dighinala and Baghaihat in the army-escorted convoy (about 3 h).',
    areas: [
      ['Ruilui Para', 'Main cottage strip and the start of every walk.'],
      ['Sajek Helipad', 'Sunrise and sunset viewpoint above the clouds.'],
      ['Konglak Para', 'Highest point of Sajek; a short steep hike to a Lushai village.'],
    ],
  },
  {
    slug: 'bandarban',
    name: 'Bandarban',
    nameBn: 'বান্দরবান',
    tagline: 'Hills, waterfalls and indigenous culture',
    district: 'Bandarban',
    bestSeason: 'October – February',
    heroImage: IMG.bandarban,
    latitude: 22.1953,
    longitude: 92.2184,
    sortOrder: 4,
    description:
      "Bangladesh's highest hills and most rugged trekking country. Drive to the cloud-level viewpoints of Nilgiri and Chimbuk, visit the Golden Temple, canoe on Meghla lake, or trek to the crater lake of Boga and the summit of Keokradong. Home to the Marma, Bawm, Mro and other indigenous communities.",
    howToReach: 'Dhaka → Bandarban by coach (8–9 h), or Chattogram → Bandarban by road (~2.5 h).',
    areas: [
      ['Nilgiri', 'Cloud-level viewpoint at 2,200 ft, 47 km from town.'],
      ['Nilachal', 'Sunset viewpoint just outside town.'],
      ['Meghla', 'Lake with hanging bridges and boating.'],
      ['Buddha Dhatu Jadi', 'The Golden Temple — largest Theravada temple in Bangladesh.'],
      ['Chimbuk Hill', 'Hilltop viewpoint on the Thanchi road.'],
      ['Boga Lake', 'Natural crater lake near Ruma; base for Keokradong treks.'],
    ],
  },
  {
    slug: 'sylhet',
    name: 'Sylhet',
    nameBn: 'সিলেট',
    tagline: 'Tea gardens, swamp forests and stone rivers',
    district: 'Sylhet',
    bestSeason: 'June – October (tea gardens all year)',
    heroImage: IMG.sylhet,
    latitude: 24.8949,
    longitude: 91.8687,
    sortOrder: 5,
    description:
      "Bangladesh's green north-east, where rolling tea estates meet the Khasi and Jaintia hills of India. Row through the flooded Ratargul swamp forest, watch stone-filled rivers pour out of the hills at Jaflong and Bichanakandi, float on the turquoise water of Lalakhal, and walk Malnichhara, the oldest commercial tea garden in the subcontinent. The city itself is a pilgrimage centre around the shrine of Hazrat Shah Jalal.",
    howToReach:
      'Dhaka → Sylhet by coach (5–6 h), by intercity train such as the Parabat, Joyantika or Upaban Express (~7 h), or by air to Osmani International Airport (~45 min).',
    areas: [
      ['Sylhet City', 'Zindabazar, the Shah Jalal shrine and the Surma riverside — base for every day trip.'],
      ['Malnichhara Tea Estate', 'The oldest commercial tea garden in the subcontinent, on the edge of the city.'],
      ['Jaflong', 'Stone-filled Piyain river below the Khasi hills, about 60 km north-east of the city.'],
      ['Ratargul', 'Freshwater swamp forest explored by small boat when it floods in the rains.'],
      ['Bichanakandi', 'Clear stony river where four hill streams meet at the border.'],
      ['Lalakhal', 'Turquoise-green river through tea hills near Jaintiapur.'],
    ],
  },
  {
    slug: 'rangamati',
    name: 'Rangamati',
    nameBn: 'রাঙামাটি',
    tagline: 'Lake town of the hill tracts',
    district: 'Rangamati',
    bestSeason: 'October – March (waterfalls in monsoon)',
    heroImage: IMG.rangamati,
    latitude: 22.6533,
    longitude: 92.1789,
    sortOrder: 6,
    description:
      'A hill town wrapped around Kaptai Lake, the largest man-made lake in Bangladesh. Hire an engine boat to the Shuvolong waterfall, eat a Chakma lunch on a lake island, cross the iconic hanging bridge and visit the Rajban Vihara monastery. Rangamati is the heart of Chakma culture, and the Kaptai national park and dam lie a short drive away.',
    howToReach:
      'Dhaka → Rangamati by coach (7–8 h), or Chattogram → Rangamati by road (~2.5–3 h). Boats to Shuvolong and the lake islands leave from Reserve Bazar and the Parjatan ghat.',
    areas: [
      ['Rangamati Town', 'Reserve Bazar, Tabalchhari and the boat ghats — the base for lake trips.'],
      ['Hanging Bridge', 'The 335 ft suspension bridge over Kaptai Lake; can go under water at peak monsoon levels.'],
      ['Kaptai Lake', 'Islands, lakeside restaurants and fishing villages, reached by engine boat.'],
      ['Shuvolong', 'Waterfall and market about an hour and a half by boat from town.'],
      ['Rajban Vihara', 'Chakma Buddhist monastery near the Chakma Raj Bari.'],
      ['Kaptai', 'Kaptai dam, the national park forest and kayaking on the southern lake.'],
    ],
  },
] as const;

type Rule = { title: string; kind: string; params?: Record<string, unknown>; description: string; source: string; effectiveDate: string };

export const rules: Record<string, Rule[]> = {
  'saint-martin': [
    {
      title: 'Tourist season 2026-27',
      kind: 'SEASON_WINDOW',
      params: { months: [11, 12, 1, 2, 3], until: '03-15' },
      description: 'Tourists may visit Saint Martin from 1 November 2026 to 15 March 2027; the island is closed to tourists for the rest of the year.',
      source: 'Ministry of Environment, Forest and Climate Change revised notification of 27 Oct 2026 (reported by TBS News and tob.news, 31 Oct 2026)',
      effectiveDate: '2026-10-27',
    },
    {
      title: 'Overnight stays',
      kind: 'OVERNIGHT_WINDOW',
      params: { months: [11, 12, 1, 2, 3], until: '03-15' },
      description:
        'Overnight stays are allowed throughout the 2026-27 season (1 Nov – 15 Mar). An earlier notice of 25 Oct allowed them only in December and January — the 27 Oct revision replaced it.',
      source: 'Ministry of Environment, Forest and Climate Change revised notification of 27 Oct 2026 (reported by TBS News, 31 Oct 2026)',
      effectiveDate: '2026-10-27',
    },
    {
      title: 'Daily visitor cap',
      kind: 'DAILY_CAP',
      params: { visitors: 3500 },
      description: 'A daily average of up to 3,500 visitors is allowed, raised from 2,000 last season.',
      source: 'Inter-ministerial meeting of 12 Oct 2026 and Ministry of Environment notice (reported by tob.news and The Times of Dhaka, 25–26 Oct 2026)',
      effectiveDate: '2026-10-25',
    },
    {
      title: 'Travel pass & QR ticket',
      kind: 'PERMIT',
      params: { document: 'QR-coded ticket with travel pass + NID/passport' },
      description:
        'Buy ship tickets only through a Bangladesh Tourism Board–approved web portal. Each ticket must carry a travel pass and QR code — tickets without one are treated as counterfeit. Carry your NID or passport.',
      source: 'Ministry of Environment, Forest and Climate Change directive (reported by The Times of Dhaka, 25 Oct 2026)',
      effectiveDate: '2026-10-25',
    },
    {
      title: 'Tk100 conservation fee',
      kind: 'INFO',
      params: { fee: 100 },
      description: 'Every visitor pays a Tk100 environmental conservation fee, collected by the Department of Environment.',
      source: 'Department of Environment, Ecologically Critical Area Management Rules 2016, rule 26 (reported by tob.news, 26 Oct 2026)',
      effectiveDate: '2026-11-01',
    },
    {
      title: 'Island conduct',
      kind: 'INFO',
      description: 'No lights, loud music or bonfires on the beach at night, no single-use plastic, no motor vehicles on the beach, and no collecting coral or shells. Last season\'s protection rules stay in force for 2026-27.',
      source: 'Department of Environment directive of 22 Oct 2025, retained for 2026-27 (tob.news, 31 Oct 2026)',
      effectiveDate: '2025-10-22',
    },
  ],
  'sajek-valley': [
    {
      title: 'Army escort convoy',
      kind: 'ESCORT',
      params: { schedule: ['10:30', '15:00'] },
      description:
        'Vehicles to Sajek travel in army-escorted convoys from Baghaihat. Departures are usually around 10:30 AM (towards Sajek) and 3:00 PM (return) — times change, confirm at the Baghaihat camp.',
      source: 'The Financial Express; Dhaka Courier; local administration',
      effectiveDate: '2024-01-01',
    },
    {
      title: 'Checkpoint registration',
      kind: 'PERMIT',
      params: { document: 'NID / passport' },
      description: 'Register at the Baghaihat checkpoint with your NID or passport. Foreign nationals submit passport copies.',
      source: 'Rangamati district administration',
      effectiveDate: '2024-01-01',
    },
    {
      title: 'Access can close',
      kind: 'INFO',
      description:
        'The road and the tourist centre can close at short notice — for heavy rain (from 7 July 2026), for security reasons, or for local blockades (from 11 October 2026). Keep a buffer day and follow official updates.',
      source: 'Rangamati and Khagrachhari district administrations; Prothom Alo; ZoomBangla (2024–2026 reports)',
      effectiveDate: '2024-01-01',
    },
  ],
  bandarban: [
    {
      title: 'Registered guide for Ruma & Thanchi',
      kind: 'GUIDE_REQUIRED',
      params: { areas: ['Boga Lake', 'Munlai Para', 'Tindu', 'Tammatungi', 'Keokradong'] },
      description:
        'Since Ruma and Thanchi reopened in June 2025, tourists must travel with a registered guide, register at the check posts or tourist information centres, and keep to the approved spots (Boga Lake, Munlai Para, Tindu, Tammatungi).',
      source: 'Bandarban district administration (reported by bdnews24 and Dhaka Tribune, June 2025)',
      effectiveDate: '2025-06-05',
    },
    {
      title: 'Foreign visitors',
      kind: 'PERMIT',
      params: { document: 'Prior permission for remote hill areas' },
      description:
        'Foreign nationals need prior permission for remote areas of the hill district. Some foreign governments, including the US, advise their citizens against travel to the Chittagong Hill Tracts.',
      source: 'Ministry of Home Affairs guidance for the Chittagong Hill Tracts; US State Department Bangladesh travel advisory',
      effectiveDate: '2024-01-01',
    },
    {
      title: 'Periodic restrictions',
      kind: 'INFO',
      description:
        'Ruma and Thanchi were closed to tourists from October 2022 to June 2025 during security operations, and Rowangchhari was still closed when they reopened. Restrictions can return at short notice — check before booking remote treks.',
      source: 'Bandarban district administration (reported by The Financial Express and Dhaka Tribune, June 2025)',
      effectiveDate: '2025-06-05',
    },
  ],
  'coxs-bazar': [
    {
      title: 'Swim between the flags',
      kind: 'INFO',
      description: 'Rip currents are strong at low tide. Swim only in flagged zones and follow lifeguard signals — a red flag means no swimming.',
      source: "Cox's Bazar beach management committee / Sea Safe lifeguards",
      effectiveDate: '2024-01-01',
    },
    {
      title: 'Marine Drive after dark',
      kind: 'INFO',
      description: 'Plan Marine Drive and Himchari visits for daylight and follow Tourist Police instructions.',
      source: "Tourist Police, Cox's Bazar region",
      effectiveDate: '2024-01-01',
    },
  ],
  sylhet: [
    {
      title: 'Border areas',
      kind: 'INFO',
      description:
        'Jaflong, Bichanakandi and Lalakhal sit on the India border. Stay on the Bangladesh side of the zero line and follow Border Guard Bangladesh (BGB) instructions.',
      source: 'Border Guard Bangladesh / Sylhet district administration',
      effectiveDate: '2024-01-01',
    },
    {
      title: 'Boat & river safety',
      kind: 'INFO',
      description:
        'Wear a life jacket on Ratargul, Bichanakandi and Lalakhal boats, hire boats only from the official ghats, and do not swim in the fast hill-stream currents after heavy rain.',
      source: 'Sylhet district administration / Tourist Police, Sylhet region',
      effectiveDate: '2024-01-01',
    },
    {
      title: 'Flash floods in the rains',
      kind: 'INFO',
      description:
        'Hill-stream rivers can rise within hours during the monsoon, and the district administration can close Jaflong, Bichanakandi, Ratargul, Lalakhal and Sada Pathor at short notice (most recently Sada Pathor for a day in June 2026). Check the forecast and keep a buffer day.',
      source: 'Sylhet district administration (reported by Dhaka Tribune and Ittefaq, June 2026); Bangladesh Water Development Board flood bulletins',
      effectiveDate: '2024-01-01',
    },
  ],
  rangamati: [
    {
      title: 'Foreign visitors',
      kind: 'PERMIT',
      params: { document: 'Prior permission for the Chittagong Hill Tracts' },
      description:
        'Foreign nationals need prior permission to visit the hill district and should carry passport copies for checkpoints. Some foreign governments, including the US, advise their citizens against travel to the Chittagong Hill Tracts.',
      source: 'Ministry of Home Affairs guidance for the Chittagong Hill Tracts; US State Department Bangladesh travel advisory',
      effectiveDate: '2024-01-01',
    },
    {
      title: 'Lake boat safety',
      kind: 'INFO',
      description: 'Use registered boats from the official ghats, wear life jackets and return before dark — lake trips are not run at night.',
      source: 'Rangamati district administration',
      effectiveDate: '2024-01-01',
    },
    {
      title: 'Hanging bridge water level',
      kind: 'INFO',
      description:
        'The hanging bridge deck goes under water when Kaptai Lake rises above about 105 ft MSL, and the bridge is then closed to visitors. It was closed during the 2026 monsoon and reopened on 5 September 2026.',
      source: 'Rangamati district administration (reported by BSS, 5 Sep 2026; The Daily Star; Dhaka Tribune)',
      effectiveDate: '2026-09-05',
    },
  ],
};

export const advisories: Record<string, { type: 'CLOSURE' | 'RESTRICTION' | 'CAUTION'; area?: string; message: string; startDate: string; endDate?: string; source: string }[]> = {
  'sajek-valley': [
    {
      type: 'CLOSURE',
      area: 'Sajek tourist centre & Sajek–Dighinala road',
      message:
        'Closed to tourists since 11 Oct 2026. The Rangamati district administration shut the Sajek tourist centre "until further notice", and the Sajek Gonoadhikar Rakkha Committee has blockaded the tourism road over its demands. Still shut as of 29 Nov 2026 with no reopening date.',
      startDate: '2026-10-11',
      source: 'Rangamati district administration notice (Outlook Bangla, 11 Oct 2026); ZoomBangla (14 Nov 2026); SportsHour24 (29 Nov 2026)',
    },
  ],
  'saint-martin': [
    {
      type: 'CAUTION',
      area: 'Overnight rule changed in late October',
      message:
        'Notices issued on 25 and 27 Oct 2026 differed on overnight stays in November and February – March. The latest (27 Oct) allows them all season — get written confirmation from your ship and hotel operator.',
      startDate: '2026-11-01',
      endDate: '2027-03-15',
      source: 'TBS News; tob.news; The Times of Dhaka (25–31 Oct 2026)',
    },
    {
      type: 'CAUTION',
      area: 'Ships',
      message: 'Ship seats and QR travel passes sell out on weekends and holidays under the 3,500-a-day cap — book at least two weeks ahead.',
      startDate: '2026-11-01',
      endDate: '2027-03-15',
      source: 'Operator booking trends (demo)',
    },
  ],
  bandarban: [
    {
      type: 'RESTRICTION',
      area: 'Rowangchhari & remote Ruma / Thanchi spots',
      message:
        'Rowangchhari stayed closed to tourists when Ruma and Thanchi reopened in June 2025. In Ruma and Thanchi only the approved spots are open — confirm Keokradong, Remakri and Nafakhum with the district administration before booking.',
      startDate: '2025-06-05',
      source: 'Bandarban district administration (reported by bdnews24 and Dhaka Tribune, June 2025)',
    },
  ],
  'coxs-bazar': [
    {
      type: 'CAUTION',
      area: 'Laboni & Sugandha points',
      message: 'Strong rip currents during low tide — swim only between the lifeguard flags.',
      startDate: '2026-10-01',
      source: 'Sea Safe lifeguard service',
    },
    {
      type: 'CAUTION',
      area: 'Beach at night',
      message: 'Tourist Police have stepped up night patrols at Laboni, Sugandha and Kolatoli. Avoid the dark casuarina groves and isolated stretches of beach after dark.',
      startDate: '2026-10-12',
      source: "Tourist Police, Cox's Bazar (reported by coxsbazarlife.com, Oct 2026)",
    },
  ],
  sylhet: [
    {
      type: 'CAUTION',
      area: 'Ratargul',
      message: 'From December the swamp forest dries out and boat rides shorten or stop — Ratargul is best from June to October.',
      startDate: '2026-12-01',
      endDate: '2027-05-31',
      source: 'Local boat operators (demo)',
    },
  ],
  rangamati: [
    {
      type: 'CAUTION',
      area: 'Shuvolong',
      message: 'The Shuvolong waterfall is only a thin stream in winter — visit in the monsoon for the full fall.',
      startDate: '2026-11-01',
      endDate: '2027-04-30',
      source: 'Local boat operators (demo)',
    },
  ],
};

export const providers = [
  { key: 'stay', email: 'stays@sagarpahar.demo', name: 'Sagar Hospitality', business: 'Sagar Hospitality Ltd (demo)' },
  { key: 'tours', email: 'tours@sagarpahar.demo', name: 'Pahar Tours', business: 'Pahar Tours & Travels (demo)' },
  { key: 'transport', email: 'transport@sagarpahar.demo', name: 'Island Line', business: 'Island Line Transport (demo)' },
  { key: 'guides', email: 'guides@sagarpahar.demo', name: 'Hill Guides', business: 'Hill Guides Cooperative (demo)' },
] as const;

type L = {
  dest: string; provider: string; type: 'HOTEL' | 'COTTAGE' | 'HOMESTAY' | 'GUIDE' | 'TRANSPORT';
  title: string; image?: string; area?: string; price: number; unit?: 'PER_NIGHT' | 'PER_PERSON' | 'PER_GROUP' | 'PER_DAY';
  capacity: number; rating?: number; reviews?: number; featured?: boolean; amenities?: string[]; tags?: string[];
  description: string; address?: string; inventory?: number;
};

const STAY_AMENITIES = ['Wi-Fi', 'Air conditioning', 'Hot water', '24h reception'];

export const listings: L[] = [
  // ---- Cox's Bazar ----
  { dest: 'coxs-bazar', provider: 'stay', type: 'HOTEL', title: 'Ocean Pearl Resort & Spa', image: '/stays/ocean-pearl-resort-spa.jpg', area: 'Kolatoli Beach', price: 9500, capacity: 2, rating: 4.7, reviews: 412, featured: true, inventory: 6,
    amenities: ['Sea view', 'Infinity pool', 'Breakfast included', 'Spa', ...STAY_AMENITIES], tags: ['sea-view', 'luxury'],
    description: 'Five-storey beachfront resort on Kolatoli with sea-view balconies, an infinity pool and a seafood grill.', address: 'Kolatoli Road, Cox\'s Bazar' },
  { dest: 'coxs-bazar', provider: 'stay', type: 'HOTEL', title: 'Sugandha Bay Hotel', image: '/stays/sugandha-bay-hotel.jpg', area: 'Sugandha Point', price: 4200, capacity: 2, rating: 4.3, reviews: 268, featured: true, inventory: 10,
    amenities: ['Breakfast included', 'Rooftop restaurant', ...STAY_AMENITIES], tags: ['central'],
    description: 'Two minutes from Sugandha beach access, with a rooftop restaurant and family rooms.', address: 'Sugandha Point, Cox\'s Bazar' },
  { dest: 'coxs-bazar', provider: 'stay', type: 'HOTEL', title: 'Laboni Comfort Inn', image: '/stays/laboni-comfort-inn.jpg', area: 'Laboni Beach', price: 2600, capacity: 3, rating: 4.0, reviews: 154,
    amenities: ['Family rooms', ...STAY_AMENITIES], tags: ['budget'],
    description: 'Simple, clean rooms near Laboni beach and the surf school — good value for groups.', address: 'Laboni Point, Cox\'s Bazar' },
  { dest: 'coxs-bazar', provider: 'stay', type: 'COTTAGE', title: 'Inani Reef Eco Cottage', image: '/stays/inani-reef-eco-cottage.jpg', area: 'Inani Beach', price: 6800, capacity: 3, rating: 4.6, reviews: 97, featured: true, inventory: 4,
    amenities: ['Private veranda', 'Breakfast included', 'Bicycle hire', 'Hot water'], tags: ['quiet', 'sea-view'],
    description: 'Bamboo-and-timber cottages a short walk from the coral-stone shore at Inani, away from the town crowds.', address: 'Marine Drive, Inani' },
  { dest: 'coxs-bazar', provider: 'stay', type: 'HOMESTAY', title: 'Marine Drive Family Homestay', image: '/stays/marine-drive-family-homestay.jpg', area: 'Himchari', price: 1800, capacity: 4, rating: 4.2, reviews: 61,
    amenities: ['Home-cooked meals', 'Garden', 'Hot water'], tags: ['budget', 'family'],
    description: 'Stay with a local family between the hills and the sea; fresh fish curry on request.', address: 'Himchari, Marine Drive' },
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: "Dhaka ⇄ Cox's Bazar · Non-AC coach", price: 1100, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'Overnight non-AC coach from Sayedabad/Arambagh, about 10–11 hours.' },
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: "Dhaka ⇄ Cox's Bazar · AC train", price: 1725, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: "Cox's Bazar Express / Parjatak Express AC chair, about 9 hours from Kamalapur." },
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: "Dhaka ⇄ Cox's Bazar · AC sleeper coach", price: 2500, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'Business-class sleeper coach with reclining berths.' },
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: "Dhaka ⇄ Cox's Bazar · Flight", price: 6500, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'About 1 hour to Cox\'s Bazar Airport; fares vary by date.' },
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: 'Easy-bike / CNG day hire', price: 1200, unit: 'PER_DAY', capacity: 3, tags: ['local'],
    description: 'Hire a CNG auto-rickshaw for town and Marine Drive sightseeing.' },
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: 'Marine Drive open jeep (day hire)', price: 3500, unit: 'PER_DAY', capacity: 8, tags: ['local-group'],
    description: 'Open-top jeep for groups along Marine Drive to Inani and Patuartek.' },
  { dest: 'coxs-bazar', provider: 'guides', type: 'GUIDE', title: 'Licensed beach & heritage guide', price: 1500, unit: 'PER_DAY', capacity: 10,
    description: 'Bangla/English speaking guide for Marine Drive, Ramu and the town markets.' },

  // ---- Saint Martin ----
  { dest: 'saint-martin', provider: 'stay', type: 'COTTAGE', title: 'Coral Breeze Cottage', image: '/stays/coral-breeze-cottage.jpg', area: 'West Beach', price: 5500, capacity: 3, rating: 4.5, reviews: 188, featured: true, inventory: 5,
    amenities: ['Beach front', 'Solar power', 'Breakfast included', 'Hammocks'], tags: ['sea-view'],
    description: 'Thatched cottages facing the sunset on the west beach, run on solar power.', address: 'West Beach, Saint Martin' },
  { dest: 'saint-martin', provider: 'stay', type: 'HOTEL', title: 'Blue Lagoon Island Resort', image: '/stays/blue-lagoon-island-resort.jpg', area: 'Jetty Ghat', price: 8000, capacity: 2, rating: 4.6, reviews: 143, featured: true, inventory: 4,
    amenities: ['Sea view', 'Restaurant', 'Generator backup', 'Hot water'], tags: ['luxury'],
    description: 'The island\'s most comfortable rooms, five minutes from the jetty, with a seafood restaurant.', address: 'Near Jetty Ghat, Saint Martin' },
  { dest: 'saint-martin', provider: 'stay', type: 'HOMESTAY', title: 'Konapara Fisherman Homestay', image: '/stays/konapara-fisherman-homestay.jpg', area: 'Konapara', price: 2200, capacity: 4, rating: 4.4, reviews: 72,
    amenities: ['Home-cooked seafood', 'Garden', 'Solar power'], tags: ['budget', 'local'],
    description: 'Simple rooms with a fishing family; join the morning catch and eat what comes in.', address: 'Konapara, Saint Martin' },
  { dest: 'saint-martin', provider: 'transport', type: 'TRANSPORT', title: "Dhaka ⇄ Cox's Bazar · Non-AC coach", price: 1100, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: "Overnight coach to Cox's Bazar, arriving in time for the morning ship." },
  { dest: 'saint-martin', provider: 'transport', type: 'TRANSPORT', title: "Dhaka ⇄ Cox's Bazar · AC coach", price: 2200, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: "AC coach to Cox's Bazar, arriving in time for the morning ship." },
  { dest: 'saint-martin', provider: 'transport', type: 'TRANSPORT', title: "Cox's Bazar ⇄ Saint Martin ship (round trip)", price: 3500, unit: 'PER_PERSON', capacity: 1, tags: ['required'],
    description: 'Return ship ticket from the BIWTA jetty, about 6–7 hours each way. Travel pass issued with the ticket.' },
  { dest: 'saint-martin', provider: 'transport', type: 'TRANSPORT', title: 'Island cycle-van tour', price: 800, unit: 'PER_DAY', capacity: 4, tags: ['local'],
    description: 'Cycle-van around the island to Konapara and Golachipa.' },

  // ---- Sajek ----
  { dest: 'sajek-valley', provider: 'stay', type: 'COTTAGE', title: 'Cloud Nine Hill Cottage', image: '/stays/cloud-nine-hill-cottage.jpg', area: 'Ruilui Para', price: 4500, capacity: 3, rating: 4.6, reviews: 231, featured: true, inventory: 6,
    amenities: ['Valley view', 'Balcony', 'Breakfast included', 'Hot water'], tags: ['view'],
    description: 'Timber cottage on the eastern edge of Ruilui Para — wake up above the clouds.', address: 'Ruilui Para, Sajek' },
  { dest: 'sajek-valley', provider: 'stay', type: 'COTTAGE', title: 'Konglak Sky Resort', image: '/stays/konglak-sky-resort.jpg', area: 'Konglak Para', price: 7000, capacity: 2, rating: 4.7, reviews: 119, featured: true, inventory: 3,
    amenities: ['Panoramic view', 'Restaurant', 'Bonfire area', 'Hot water'], tags: ['luxury', 'view'],
    description: 'Sajek\'s highest stay, with glass-fronted rooms facing the Mizoram hills.', address: 'Konglak Para, Sajek' },
  { dest: 'sajek-valley', provider: 'stay', type: 'HOMESTAY', title: 'Lushai Heritage Homestay', image: '/stays/lushai-heritage-homestay.jpg', area: 'Ruilui Para', price: 1800, capacity: 4, rating: 4.3, reviews: 84,
    amenities: ['Local meals', 'Cultural evenings'], tags: ['budget', 'local'],
    description: 'Stay with a Lushai family; bamboo-chicken dinner and stories of the hills.', address: 'Ruilui Para, Sajek' },
  { dest: 'sajek-valley', provider: 'transport', type: 'TRANSPORT', title: 'Dhaka ⇄ Khagrachhari · Non-AC coach', price: 750, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'Overnight coach to Khagrachhari, about 7–8 hours.' },
  { dest: 'sajek-valley', provider: 'transport', type: 'TRANSPORT', title: 'Dhaka ⇄ Khagrachhari · AC coach', price: 1500, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'AC coach to Khagrachhari, about 7–8 hours.' },
  { dest: 'sajek-valley', provider: 'transport', type: 'TRANSPORT', title: 'Khagrachhari ⇄ Sajek chander gari (round trip)', price: 11000, unit: 'PER_GROUP', capacity: 12, tags: ['required'],
    description: 'Open jeep for up to 12 people, including the Baghaihat convoy and Hajachora stop.' },
  { dest: 'sajek-valley', provider: 'guides', type: 'GUIDE', title: 'Konglak trail guide', price: 1000, unit: 'PER_DAY', capacity: 10,
    description: 'Local guide for the Konglak Para hike and village visits.' },

  // ---- Bandarban ----
  { dest: 'bandarban', provider: 'stay', type: 'HOTEL', title: 'Nilgiri Ridge Resort', image: '/stays/nilgiri-ridge-resort.jpg', area: 'Nilgiri', price: 7500, capacity: 2, rating: 4.6, reviews: 176, featured: true, inventory: 4,
    amenities: ['Cloud-level view', 'Restaurant', 'Breakfast included', 'Hot water'], tags: ['luxury', 'view'],
    description: 'Hill-top rooms at 2,200 ft where clouds drift past the balcony at dawn.', address: 'Thanchi Road, Nilgiri' },
  { dest: 'bandarban', provider: 'stay', type: 'COTTAGE', title: 'Meghla Lakeview Cottage', image: '/stays/meghla-lakeview-cottage.jpg', area: 'Meghla', price: 3800, capacity: 3, rating: 4.4, reviews: 109, featured: true, inventory: 6,
    amenities: ['Lake view', 'Garden', 'Breakfast included', ...STAY_AMENITIES], tags: ['family'],
    description: 'Cottages by Meghla lake, close to town, the Golden Temple and Nilachal.', address: 'Meghla, Bandarban' },
  { dest: 'bandarban', provider: 'stay', type: 'HOMESTAY', title: 'Boga Lake Bawm Homestay', image: '/stays/boga-lake-bawm-homestay.jpg', area: 'Boga Lake', price: 1200, capacity: 4, rating: 4.5, reviews: 58,
    amenities: ['Local meals', 'Lake view'], tags: ['budget', 'trek'],
    description: 'Basic bamboo rooms with a Bawm family on the shore of Boga Lake — base for Keokradong.', address: 'Boga Lake, Ruma' },
  { dest: 'bandarban', provider: 'transport', type: 'TRANSPORT', title: 'Dhaka ⇄ Bandarban · Non-AC coach', price: 850, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'Overnight coach, about 8–9 hours.' },
  { dest: 'bandarban', provider: 'transport', type: 'TRANSPORT', title: 'Dhaka ⇄ Bandarban · AC coach', price: 1600, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'AC coach, about 8–9 hours.' },
  { dest: 'bandarban', provider: 'transport', type: 'TRANSPORT', title: 'Chander gari day hire (Nilgiri / Chimbuk)', price: 5500, unit: 'PER_DAY', capacity: 10, tags: ['local'],
    description: 'Open jeep for the Meghla – Chimbuk – Nilgiri hill road.' },
  { dest: 'bandarban', provider: 'guides', type: 'GUIDE', title: 'Registered hill guide (Ruma / Boga Lake)', price: 1500, unit: 'PER_DAY', capacity: 8,
    description: 'Registered guide who handles checkpoint registration for remote routes.' },

  // ---- Sylhet ----
  { dest: 'sylhet', provider: 'stay', type: 'HOTEL', title: 'Surma Riverside Hotel', image: '/stays/surma-riverside-hotel.jpg', area: 'Sylhet City', price: 4800, capacity: 2, rating: 4.4, reviews: 203, featured: true, inventory: 8,
    amenities: ['River view', 'Breakfast included', 'Rooftop restaurant', ...STAY_AMENITIES], tags: ['central'],
    description: 'Modern rooms on the Surma riverside, a short ride from Zindabazar and the Shah Jalal shrine.', address: 'Surma Riverside, Sylhet' },
  { dest: 'sylhet', provider: 'stay', type: 'COTTAGE', title: 'Tea Valley Bungalow Resort', image: '/stays/tea-valley-bungalow-resort.jpg', area: 'Malnichhara Tea Estate', price: 8500, capacity: 2, rating: 4.7, reviews: 128, featured: true, inventory: 4,
    amenities: ['Tea garden view', 'Swimming pool', 'Breakfast included', 'Hot water'], tags: ['luxury', 'view'],
    description: 'Hill-top bungalows above the tea bushes on the edge of the city, with a pool facing the garden.', address: 'Airport Road, Sylhet' },
  { dest: 'sylhet', provider: 'stay', type: 'COTTAGE', title: 'Jaflong Hillview Cottage', image: '/stays/jaflong-hillview-cottage.jpg', area: 'Jaflong', price: 3500, capacity: 3, rating: 4.3, reviews: 76, inventory: 5,
    amenities: ['River view', 'Balcony', 'Hot water'], tags: ['view'],
    description: 'Simple cottages looking over the Piyain river and the Khasi hills — wake up before the day-trip crowds.', address: 'Jaflong, Gowainghat' },
  { dest: 'sylhet', provider: 'stay', type: 'HOMESTAY', title: 'Lalakhal Riverside Homestay', image: '/stays/lalakhal-riverside-homestay.jpg', area: 'Lalakhal', price: 1600, capacity: 4, rating: 4.4, reviews: 52,
    amenities: ['Home-cooked meals', 'Garden'], tags: ['budget', 'local'],
    description: 'Family rooms a short walk from the turquoise river; Sylheti home cooking on request.', address: 'Sarighat, Jaintiapur' },
  { dest: 'sylhet', provider: 'transport', type: 'TRANSPORT', title: 'Dhaka ⇄ Sylhet · Non-AC coach', price: 700, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'Coach from Sayedabad or Mohakhali, about 5–6 hours.' },
  { dest: 'sylhet', provider: 'transport', type: 'TRANSPORT', title: 'Dhaka ⇄ Sylhet · AC train', price: 720, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'AC chair on the Parabat, Joyantika or Upaban Express from Kamalapur, about 7 hours.' },
  { dest: 'sylhet', provider: 'transport', type: 'TRANSPORT', title: 'Dhaka ⇄ Sylhet · AC coach', price: 1500, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'AC coach with reclining seats, about 5–6 hours.' },
  { dest: 'sylhet', provider: 'transport', type: 'TRANSPORT', title: 'Dhaka ⇄ Sylhet · Flight', price: 4800, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'About 45 minutes to Osmani International Airport; fares vary by date.' },
  { dest: 'sylhet', provider: 'transport', type: 'TRANSPORT', title: 'CNG day hire (city & tea gardens)', price: 1500, unit: 'PER_DAY', capacity: 3, tags: ['local'],
    description: 'CNG auto-rickshaw for the city, the shrines and Malnichhara tea garden.' },
  { dest: 'sylhet', provider: 'transport', type: 'TRANSPORT', title: 'Microbus day hire (Jaflong / Bichanakandi)', price: 4500, unit: 'PER_DAY', capacity: 10, tags: ['local-group'],
    description: 'Microbus with driver for the Jaflong, Lalakhal or Bichanakandi day trips.' },
  { dest: 'sylhet', provider: 'guides', type: 'GUIDE', title: 'Sylhet day-trip guide', price: 1500, unit: 'PER_DAY', capacity: 10,
    description: 'Bangla/English speaking guide who arranges boats at Ratargul, Bichanakandi and Lalakhal.' },

  // ---- Rangamati ----
  { dest: 'rangamati', provider: 'stay', type: 'HOTEL', title: 'Kaptai Lakeshore Resort', image: '/stays/kaptai-lakeshore-resort.jpg', area: 'Kaptai Lake', price: 6500, capacity: 2, rating: 4.6, reviews: 141, featured: true, inventory: 5,
    amenities: ['Lake view', 'Restaurant', 'Breakfast included', ...STAY_AMENITIES], tags: ['luxury', 'view'],
    description: 'Lake-facing rooms with a private jetty — boats to Shuvolong leave from the doorstep.', address: 'Lake Road, Rangamati' },
  { dest: 'rangamati', provider: 'stay', type: 'COTTAGE', title: 'Hanging Bridge Lakeview Cottage', image: '/stays/hanging-bridge-lakeview-cottage.jpg', area: 'Hanging Bridge', price: 3200, capacity: 3, rating: 4.4, reviews: 97, featured: true, inventory: 6,
    amenities: ['Lake view', 'Garden', 'Breakfast included', 'Hot water'], tags: ['family', 'view'],
    description: 'Garden cottages a few minutes from the hanging bridge, with sunset over the lake.', address: 'Parjatan Area, Rangamati' },
  { dest: 'rangamati', provider: 'stay', type: 'HOMESTAY', title: 'Chakma Heritage Homestay', image: '/stays/chakma-heritage-homestay.jpg', area: 'Rangamati Town', price: 1400, capacity: 4, rating: 4.5, reviews: 64,
    amenities: ['Local meals', 'Cultural evenings'], tags: ['budget', 'local'],
    description: 'Stay with a Chakma family; bamboo-shoot curry, handloom weaving and stories of the lake.', address: 'Tabalchhari, Rangamati' },
  { dest: 'rangamati', provider: 'transport', type: 'TRANSPORT', title: 'Dhaka ⇄ Rangamati · Non-AC coach', price: 800, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'Overnight coach from Fakirapool or Sayedabad, about 7–8 hours.' },
  { dest: 'rangamati', provider: 'transport', type: 'TRANSPORT', title: 'Dhaka ⇄ Rangamati · AC coach', price: 1500, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:dhaka'],
    description: 'AC coach, about 7–8 hours.' },
  { dest: 'rangamati', provider: 'transport', type: 'TRANSPORT', title: 'CNG day hire (town & Kaptai road)', price: 1500, unit: 'PER_DAY', capacity: 3, tags: ['local'],
    description: 'CNG auto-rickshaw for town sights, Rajban Vihara and the hanging bridge.' },
  { dest: 'rangamati', provider: 'transport', type: 'TRANSPORT', title: 'Kaptai Lake engine boat (day hire)', price: 3000, unit: 'PER_DAY', capacity: 15, tags: ['local-group'],
    description: 'Engine boat from Reserve Bazar for Shuvolong, the lake islands and Rajban Vihara.' },
  { dest: 'rangamati', provider: 'guides', type: 'GUIDE', title: 'Lake & Chakma culture guide', price: 1200, unit: 'PER_DAY', capacity: 10,
    description: 'Local guide for the lake islands, Rajban Vihara and the Tribal Cultural Institute museum.' },

  // ---- routes from other cities (planner picks by the traveller's origin) ----
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: "Chattogram ⇄ Cox's Bazar · AC coach", price: 900, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:chattogram'],
    description: 'AC coach from Dampara/BRTC terminal, about 3.5–4 hours.' },
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: "Chattogram ⇄ Cox's Bazar · Train", price: 450, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:chattogram'],
    description: 'Intercity train on the Chattogram–Cox\'s Bazar line, about 2.5–3 hours.' },
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: "Sylhet ⇄ Cox's Bazar · AC coach", price: 2300, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:sylhet'],
    description: 'Overnight AC coach, about 13–14 hours.' },
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: "Rajshahi ⇄ Cox's Bazar · AC coach", price: 2100, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:rajshahi'],
    description: 'Overnight AC coach via Dhaka, about 15 hours.' },
  { dest: 'coxs-bazar', provider: 'transport', type: 'TRANSPORT', title: "Khulna ⇄ Cox's Bazar · Non-AC coach", price: 1500, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:khulna'],
    description: 'Overnight coach via Padma Bridge, about 14 hours.' },
  { dest: 'saint-martin', provider: 'transport', type: 'TRANSPORT', title: "Chattogram ⇄ Cox's Bazar · AC coach", price: 900, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:chattogram'],
    description: "Early coach to Cox's Bazar in time for the morning ship." },
  { dest: 'saint-martin', provider: 'transport', type: 'TRANSPORT', title: "Sylhet ⇄ Cox's Bazar · AC coach", price: 2300, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:sylhet'],
    description: "Overnight coach to Cox's Bazar, arriving for the morning ship." },
  { dest: 'sajek-valley', provider: 'transport', type: 'TRANSPORT', title: 'Chattogram ⇄ Khagrachhari · Non-AC bus', price: 400, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:chattogram'],
    description: 'Bus from Oxygen More, about 4 hours.' },
  { dest: 'sajek-valley', provider: 'transport', type: 'TRANSPORT', title: 'Sylhet ⇄ Khagrachhari · Non-AC coach', price: 1100, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:sylhet'],
    description: 'Overnight coach via Feni, about 10 hours.' },
  { dest: 'bandarban', provider: 'transport', type: 'TRANSPORT', title: 'Chattogram ⇄ Bandarban · Non-AC bus', price: 300, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:chattogram'],
    description: 'Purbani/Purabi bus from Bahaddarhat, about 2.5 hours.' },
  { dest: 'bandarban', provider: 'transport', type: 'TRANSPORT', title: 'Sylhet ⇄ Bandarban · AC coach', price: 1900, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:sylhet'],
    description: 'Overnight AC coach, about 12 hours.' },
  { dest: 'sylhet', provider: 'transport', type: 'TRANSPORT', title: 'Chattogram ⇄ Sylhet · Intercity train', price: 550, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:chattogram'],
    description: 'Paharika or Udayan Express, about 9–10 hours.' },
  { dest: 'sylhet', provider: 'transport', type: 'TRANSPORT', title: 'Chattogram ⇄ Sylhet · AC coach', price: 1400, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:chattogram'],
    description: 'AC coach, about 7–8 hours.' },
  { dest: 'sylhet', provider: 'transport', type: 'TRANSPORT', title: 'Rajshahi ⇄ Sylhet · AC coach', price: 1600, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:rajshahi'],
    description: 'Overnight AC coach, about 10–11 hours.' },
  { dest: 'sylhet', provider: 'transport', type: 'TRANSPORT', title: 'Khulna ⇄ Sylhet · Non-AC coach', price: 1100, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:khulna'],
    description: 'Overnight coach via Padma Bridge, about 11 hours.' },
  { dest: 'rangamati', provider: 'transport', type: 'TRANSPORT', title: 'Chattogram ⇄ Rangamati · Non-AC bus', price: 250, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:chattogram'],
    description: 'Bus from Oxygen More, about 2.5–3 hours.' },
  { dest: 'rangamati', provider: 'transport', type: 'TRANSPORT', title: 'Sylhet ⇄ Rangamati · Non-AC coach', price: 1100, unit: 'PER_PERSON', capacity: 1, tags: ['intercity', 'one-way', 'from:sylhet'],
    description: 'Overnight coach via Feni and Chattogram, about 10–11 hours.' },
];

export const experiences: Record<string, { title: string; price: number; hours: number; interests: string[]; months?: number[]; verified?: boolean; description: string }[]> = {
  'coxs-bazar': [
    { title: 'Paragliding at Himchari', price: 4000, hours: 1, interests: ['adventure'], months: [10, 11, 12, 1, 2, 3], verified: true, description: 'Tandem flight over the hills and the sea with a certified pilot.' },
    { title: 'Surf lesson at Laboni beach', price: 2500, hours: 2, interests: ['adventure', 'beach'], verified: true, description: 'Board, rash guard and instructor included.' },
    { title: 'Marine Drive sunset ride to Inani', price: 1500, hours: 4, interests: ['nature', 'beach'], description: 'Hills on one side, the sea on the other — finishing with sunset at Inani.' },
    { title: 'Ramu Buddhist heritage tour', price: 800, hours: 3, interests: ['culture'], description: 'Centuries-old monasteries and the 100 ft reclining Buddha.' },
    { title: 'Seafood night at Kolatoli', price: 1200, hours: 2, interests: ['food'], description: 'Pick your fish fresh off the ice; grilled on the spot.' },
  ],
  'saint-martin': [
    { title: 'Chera Dwip walk & snorkel', price: 1500, hours: 4, interests: ['beach', 'adventure'], verified: true, description: 'Low-tide walk to the coral islet with snorkel gear.' },
    { title: 'West beach sunset cycle', price: 400, hours: 2, interests: ['nature', 'beach'], description: 'Hire a bicycle and ride the coconut-lined shore at sunset.' },
    { title: 'Fresh coconut & fish fry trail', price: 600, hours: 2, interests: ['food'], description: 'Taste the island\'s coconuts and fried coral fish.' },
  ],
  'sajek-valley': [
    { title: 'Konglak Para sunrise hike', price: 500, hours: 2, interests: ['adventure', 'nature'], description: 'A steep 30-minute climb to the highest point of Sajek for sunrise.' },
    { title: 'Ruilui cultural evening', price: 600, hours: 2, interests: ['culture', 'food'], description: 'Lushai and Tripura songs with bamboo-chicken dinner.' },
    { title: 'Hajachora waterfall detour', price: 800, hours: 2, interests: ['nature', 'adventure'], months: [6, 7, 8, 9, 10], description: 'Short trek to a monsoon waterfall on the way up.' },
  ],
  bandarban: [
    { title: 'Nilachal sunset & Meghla lake', price: 700, hours: 3, interests: ['nature'], description: 'Hanging bridges at Meghla, then sunset over the hills at Nilachal.' },
    { title: 'Golden Temple visit', price: 300, hours: 2, interests: ['culture'], description: 'Buddha Dhatu Jadi — the largest Theravada temple in Bangladesh.' },
    { title: 'Boga Lake overnight trek', price: 3500, hours: 24, interests: ['adventure', 'nature'], months: [10, 11, 12, 1, 2, 3], verified: true, description: 'Guided trek with checkpoint registration and a night by the lake.' },
    { title: 'Sangu river boat ride', price: 1500, hours: 3, interests: ['nature'], description: 'Country boat along the Sangu river past Marma villages.' },
  ],
  sylhet: [
    { title: 'Ratargul swamp forest boat ride', price: 1200, hours: 3, interests: ['nature'], months: [6, 7, 8, 9, 10], verified: true, description: 'Small country boat between the flooded koroch and hijol trees, with a watchtower stop.' },
    { title: 'Jaflong & Zero Point day trip', price: 2500, hours: 8, interests: ['nature'], description: 'Stone-filled Piyain river, the Dawki bridge view and a Khasi village on the way back.' },
    { title: 'Bichanakandi stone river trip', price: 2000, hours: 6, interests: ['nature', 'adventure'], months: [5, 6, 7, 8, 9, 10], description: 'Boat from Hadarpar to the clear stony river where four hill streams meet.' },
    { title: 'Lalakhal turquoise river cruise', price: 1500, hours: 3, interests: ['nature'], description: 'Boat through tea hills on the turquoise-green river near Jaintiapur.' },
    { title: 'Malnichhara tea garden walk', price: 500, hours: 2, interests: ['nature', 'culture'], description: 'Walk the oldest commercial tea garden in the subcontinent with a local guide.' },
    { title: 'Shah Jalal & Shah Paran shrines', price: 300, hours: 2, interests: ['culture'], description: 'Visit the two great Sufi shrines that give Sylhet its name as a spiritual city.' },
    { title: 'Sylheti food trail', price: 800, hours: 2, interests: ['food'], description: 'Satkora beef, akhni pulao and shatkora pickle at Zindabazar\'s old eateries.' },
  ],
  rangamati: [
    { title: 'Kaptai Lake boat day to Shuvolong', price: 900, hours: 6, interests: ['nature'], verified: true, description: 'Engine boat across the lake to the Shuvolong waterfall and market, back by sunset.' },
    { title: 'Kayaking on Kaptai Lake', price: 1200, hours: 2, interests: ['adventure', 'nature'], months: [10, 11, 12, 1, 2, 3], verified: true, description: 'Guided kayak paddle on the calm southern lake near Kaptai.' },
    { title: 'Rajban Vihara & Chakma Raj Bari', price: 300, hours: 2, interests: ['culture'], description: 'Chakma Buddhist monastery and the palace of the Chakma circle chief.' },
    { title: 'Island lunch on the lake', price: 900, hours: 2, interests: ['food'], description: 'Bamboo chicken and fresh lake fish at an island restaurant run by local families.' },
    { title: 'Kaptai national park forest walk', price: 600, hours: 3, interests: ['nature'], description: 'Shaded trail through one of the oldest teak plantations in the region.' },
  ],
};

export const routes: Record<string, { name: string; description: string; terrain: string; hours: number; tags: string[]; segments: [string, string, number, boolean?][] }[]> = {
  'coxs-bazar': [
    { name: 'Marine Drive coastal ride', description: 'The 80 km sea-side road south of town.', terrain: 'paved', hours: 5, tags: ['daylight'],
      segments: [['Kolatoli', 'Himchari', 12, true], ['Himchari', 'Inani', 15, true], ['Inani', 'Patuartek', 8]] },
    { name: 'Ramu heritage loop', description: 'Monasteries and the reclining Buddha.', terrain: 'paved', hours: 3, tags: [],
      segments: [['Kolatoli', 'Ramu', 16], ['Ramu', 'Kolatoli', 16]] },
  ],
  'saint-martin': [
    { name: 'Island circuit walk', description: 'Walk or cycle around the island.', terrain: 'island', hours: 4, tags: ['low-tide'],
      segments: [['Jetty Ghat', 'West Beach', 1.5, true], ['West Beach', 'Konapara', 2.5], ['Konapara', 'Chera Dwip', 3]] },
  ],
  'sajek-valley': [
    { name: 'Sajek ridge walk', description: 'Along the ridge from the cottages to Konglak.', terrain: 'hill', hours: 3, tags: ['steep'],
      segments: [['Ruilui Para', 'Sajek Helipad', 0.8, true], ['Sajek Helipad', 'Konglak Para', 2]] },
  ],
  bandarban: [
    { name: 'Nilgiri – Chimbuk hill drive', description: 'Bangladesh\'s most scenic hill road.', terrain: 'hill', hours: 6, tags: ['jeep'],
      segments: [['Bandarban town', 'Meghla', 4], ['Meghla', 'Chimbuk', 26, true], ['Chimbuk', 'Nilgiri', 20]] },
    { name: 'Town highlights', description: 'Golden Temple and Nilachal.', terrain: 'paved', hours: 3, tags: [],
      segments: [['Bandarban town', 'Golden Temple', 4], ['Golden Temple', 'Nilachal', 6]] },
  ],
  sylhet: [
    { name: 'Jaflong highway day trip', description: 'North-east along the Sylhet–Tamabil road to the Piyain river.', terrain: 'paved', hours: 8, tags: ['daylight'],
      segments: [['Sylhet City', 'Jaintiapur', 42, true], ['Jaintiapur', 'Jaflong', 18]] },
    { name: 'Ratargul & Lalakhal loop', description: 'Swamp forest in the morning, turquoise river in the afternoon.', terrain: 'paved', hours: 8, tags: ['boat'],
      segments: [['Sylhet City', 'Ratargul', 26, true], ['Ratargul', 'Sarighat (Lalakhal)', 45], ['Sarighat (Lalakhal)', 'Sylhet City', 37]] },
  ],
  rangamati: [
    { name: 'Kaptai Lake boat circuit', description: 'Engine-boat loop to the waterfall, an island lunch and the monastery.', terrain: 'lake', hours: 6, tags: ['boat', 'daylight'],
      segments: [['Reserve Bazar ghat', 'Shuvolong', 25, true], ['Shuvolong', 'Rajban Vihara', 22], ['Rajban Vihara', 'Hanging Bridge', 3]] },
    { name: 'Town highlights', description: 'Hanging bridge, the cultural institute museum and the Chakma palace.', terrain: 'paved', hours: 3, tags: [],
      segments: [['Rangamati Town', 'Tribal Cultural Institute', 3], ['Tribal Cultural Institute', 'Hanging Bridge', 4], ['Hanging Bridge', 'Rajban Vihara', 5]] },
  ],
};

type Pkg = {
  slug: string; dest: string; title: string; summary: string; days: number; nights: number; price: number; oldPrice?: number;
  featured?: boolean; min?: number; max?: number; highlights: string[]; inclusions: string[]; exclusions: string[];
  itinerary: { day: number; title: string; details: string }[];
};

const COMMON_EXCL = ['Personal expenses', 'Travel insurance', 'Anything not listed in inclusions'];

export const packages: Pkg[] = [
  {
    slug: 'coxs-bazar-beach-escape-3d2n', dest: 'coxs-bazar', title: "Cox's Bazar Beach Escape", days: 3, nights: 2, price: 8500, oldPrice: 9900, featured: true,
    summary: 'Two nights by Sugandha beach with a Marine Drive day out to Himchari and Inani.',
    highlights: ['Sea-front hotel at Sugandha', 'Marine Drive jeep day', 'Sunset at Inani', 'Seafood dinner'],
    inclusions: ['AC coach Dhaka ⇄ Cox\'s Bazar', '2 nights hotel (twin share)', 'Daily breakfast', 'Marine Drive jeep tour', 'Tour coordinator'],
    exclusions: ['Lunch & dinner', ...COMMON_EXCL],
    itinerary: [
      { day: 1, title: 'Arrive & beach time', details: 'Morning arrival, check-in near Sugandha Point, afternoon on the beach and the Burmese market.' },
      { day: 2, title: 'Marine Drive', details: 'Jeep ride to Himchari waterfall, Inani coral-stone beach and Patuartek; sunset at Inani.' },
      { day: 3, title: 'Laboni & departure', details: 'Morning at Laboni beach, shopping for dried fish and pearls, evening coach to Dhaka.' },
    ],
  },
  {
    slug: 'coxs-bazar-luxury-getaway-4d3n', dest: 'coxs-bazar', title: "Cox's Bazar Luxury Getaway", days: 4, nights: 3, price: 24500, featured: true,
    summary: 'Fly in, stay at a five-star beachfront resort and add paragliding and a private Marine Drive tour.',
    highlights: ['Return flights', 'Beachfront resort with pool', 'Paragliding at Himchari', 'Private car on Marine Drive'],
    inclusions: ['Return flight Dhaka ⇄ Cox\'s Bazar', '3 nights at a 5-star resort', 'Breakfast & dinner', 'Paragliding flight', 'Private car with driver'],
    exclusions: ['Lunch', ...COMMON_EXCL],
    itinerary: [
      { day: 1, title: 'Fly in', details: 'Airport pick-up, resort check-in and sunset by the pool.' },
      { day: 2, title: 'Paragliding & Inani', details: 'Morning tandem paragliding at Himchari, afternoon at Inani beach.' },
      { day: 3, title: 'Ramu & spa', details: 'Ramu Buddhist heritage tour, spa session back at the resort.' },
      { day: 4, title: 'Fly home', details: 'Leisurely breakfast and airport drop.' },
    ],
  },
  {
    slug: 'marine-drive-ramu-explorer-2d1n', dest: 'coxs-bazar', title: 'Marine Drive & Ramu Explorer', days: 2, nights: 1, price: 5200,
    summary: 'A short weekend break covering Marine Drive and the monasteries of Ramu.',
    highlights: ['Marine Drive ride', 'Ramu monasteries', 'Budget-friendly'],
    inclusions: ['1 night hotel', 'Breakfast', 'CNG for sightseeing', 'Guide'],
    exclusions: ['Transport from Dhaka', 'Lunch & dinner', ...COMMON_EXCL],
    itinerary: [
      { day: 1, title: 'Marine Drive', details: 'Himchari, Inani and Patuartek with a local guide.' },
      { day: 2, title: 'Ramu', details: 'Monasteries and reclining Buddha, back by early afternoon.' },
    ],
  },
  {
    slug: 'saint-martin-coral-island-3d2n', dest: 'saint-martin', title: 'Saint Martin Coral Island (Nov – Mar)', days: 3, nights: 2, price: 12500, oldPrice: 13900, featured: true, max: 12,
    summary: 'Two nights on the coral island — overnight stays are allowed all season this year (1 Nov – 15 Mar) — with Chera Dwip at low tide.',
    highlights: ['QR travel pass arranged', 'West-beach cottage', 'Chera Dwip snorkel walk', 'Fresh seafood'],
    inclusions: ['AC coach Dhaka ⇄ Cox\'s Bazar', 'Return ship with QR travel pass', 'Tk100 conservation fee', '2 nights cottage (twin share)', 'All meals on the island', 'Guide'],
    exclusions: COMMON_EXCL,
    itinerary: [
      { day: 1, title: 'Ship to the island', details: 'Morning ship from Cox\'s Bazar, check-in at the west beach, sunset walk.' },
      { day: 2, title: 'Chera Dwip', details: 'Low-tide walk to Chera Dwip, snorkelling, evening fish fry.' },
      { day: 3, title: 'Back to the mainland', details: 'Morning cycle around Golachipa, afternoon ship back, night coach to Dhaka.' },
    ],
  },
  {
    slug: 'saint-martin-day-trip', dest: 'saint-martin', title: "Saint Martin Day Trip from Cox's Bazar", days: 1, nights: 0, price: 4800,
    summary: 'Same-day return ship to the island for travellers short on time — runs all season, 1 Nov – 15 Mar.',
    highlights: ['Runs 1 Nov – 15 Mar', 'Ship & QR travel pass', 'Lunch on the island'],
    inclusions: ['Return ship with QR travel pass', 'Tk100 conservation fee', 'Lunch', 'Guide'],
    exclusions: ['Hotel in Cox\'s Bazar', ...COMMON_EXCL],
    itinerary: [{ day: 1, title: 'Island day', details: 'Morning ship, about 3 hours on the island with lunch, evening ship back.' }],
  },
  {
    slug: 'sajek-valley-cloud-tour-3d2n', dest: 'sajek-valley', title: 'Sajek Valley Cloud Tour', days: 3, nights: 2, price: 7900, featured: true, min: 2,
    summary: 'Two nights above the clouds in Ruilui Para with sunrise at Konglak.',
    highlights: ['Valley-view cottage', 'Escort convoy handled', 'Konglak sunrise', 'Hajachora waterfall'],
    inclusions: ['Non-AC coach Dhaka ⇄ Khagrachhari', 'Shared chander gari', '2 nights cottage', 'All meals in Sajek', 'Guide'],
    exclusions: COMMON_EXCL,
    itinerary: [
      { day: 1, title: 'Up to Sajek', details: 'Morning in Khagrachhari, convoy via Baghaihat, check-in and sunset at the helipad.' },
      { day: 2, title: 'Konglak & clouds', details: 'Sunrise hike to Konglak Para, slow day watching the clouds, cultural evening.' },
      { day: 3, title: 'Down the hills', details: 'Afternoon convoy back to Khagrachhari, Alutila cave if time allows, night coach.' },
    ],
  },
  {
    slug: 'sajek-khagrachhari-combo-4d3n', dest: 'sajek-valley', title: 'Sajek & Khagrachhari Combo', days: 4, nights: 3, price: 11500, min: 2,
    summary: 'Sajek plus Khagrachhari\'s Alutila cave, Richhang waterfall and the hanging bridge.',
    highlights: ['2 nights Sajek + 1 night Khagrachhari', 'Alutila cave', 'Richhang waterfall'],
    inclusions: ['AC coach', 'Private chander gari', '3 nights stay', 'All meals', 'Guide'],
    exclusions: COMMON_EXCL,
    itinerary: [
      { day: 1, title: 'Khagrachhari', details: 'Alutila cave, Richhang waterfall and the hanging bridge.' },
      { day: 2, title: 'Convoy to Sajek', details: 'Morning convoy, sunset at the helipad.' },
      { day: 3, title: 'Sajek', details: 'Konglak sunrise, village walk, free afternoon.' },
      { day: 4, title: 'Return', details: 'Return convoy and night coach to Dhaka.' },
    ],
  },
  {
    slug: 'bandarban-hills-explorer-3d2n', dest: 'bandarban', title: 'Bandarban Hills Explorer', days: 3, nights: 2, price: 8900, featured: true,
    summary: 'Nilgiri, Chimbuk, the Golden Temple and Nilachal sunset — the classic Bandarban circuit.',
    highlights: ['Nilgiri clouds', 'Golden Temple', 'Meghla hanging bridge', 'Nilachal sunset'],
    inclusions: ['AC coach Dhaka ⇄ Bandarban', '2 nights cottage', 'Breakfast', 'Chander gari for Nilgiri day', 'Guide'],
    exclusions: ['Lunch & dinner', ...COMMON_EXCL],
    itinerary: [
      { day: 1, title: 'Town highlights', details: 'Golden Temple, Meghla lake and sunset at Nilachal.' },
      { day: 2, title: 'Nilgiri & Chimbuk', details: 'Jeep up the hill road to Chimbuk and Nilgiri, lunch above the clouds.' },
      { day: 3, title: 'Sangu & departure', details: 'Morning boat ride on the Sangu, evening coach to Dhaka.' },
    ],
  },
  {
    slug: 'boga-lake-keokradong-trek-4d3n', dest: 'bandarban', title: 'Boga Lake & Keokradong Trek', days: 4, nights: 3, price: 13500, min: 2, max: 10,
    summary: 'Guided trek to the crater lake of Boga and the summit of Keokradong, with all permits.',
    highlights: ['Registered guide & permits', 'Night at Boga Lake', 'Keokradong summit', 'Bawm village stays'],
    inclusions: ['AC coach', 'Jeep to Ruma & Boga', 'Registered guide', 'Homestays', 'All meals on trek'],
    exclusions: ['Porter (optional)', ...COMMON_EXCL],
    itinerary: [
      { day: 1, title: 'Ruma', details: 'Drive to Ruma, register at the checkpoint, jeep to Boga Lake.' },
      { day: 2, title: 'Keokradong', details: 'Trek via Darjeeling Para to the summit and back to Boga.' },
      { day: 3, title: 'Boga Lake', details: 'Rest day by the lake, Bawm village visit.' },
      { day: 4, title: 'Return', details: 'Jeep back to Bandarban, night coach to Dhaka.' },
    ],
  },
  {
    slug: 'sylhet-tea-and-rivers-3d2n', dest: 'sylhet', title: 'Sylhet Tea & Rivers Tour', days: 3, nights: 2, price: 7500, oldPrice: 8500, featured: true,
    summary: 'Tea gardens, the shrines, Jaflong\'s stone river and a turquoise boat ride at Lalakhal.',
    highlights: ['Riverside hotel in the city', 'Jaflong & Zero Point', 'Lalakhal boat ride', 'Malnichhara tea garden'],
    inclusions: ['AC coach Dhaka ⇄ Sylhet', '2 nights hotel (twin share)', 'Daily breakfast', 'Microbus for both day trips', 'Lalakhal boat', 'Guide'],
    exclusions: ['Lunch & dinner', ...COMMON_EXCL],
    itinerary: [
      { day: 1, title: 'City & tea', details: 'Morning arrival, Shah Jalal shrine, afternoon walk in Malnichhara tea garden, Sylheti dinner at Zindabazar.' },
      { day: 2, title: 'Jaflong', details: 'Microbus to Jaflong, the Piyain river and Zero Point, Khasi village on the way back.' },
      { day: 3, title: 'Lalakhal & departure', details: 'Boat on the turquoise river at Lalakhal, back to the city for the evening coach.' },
    ],
  },
  {
    slug: 'ratargul-bichanakandi-monsoon-2d1n', dest: 'sylhet', title: 'Ratargul & Bichanakandi Monsoon Trip', days: 2, nights: 1, price: 5500, min: 2, max: 12,
    summary: 'The swamp forest and the stone river at their best — a short rainy-season break from June to October.',
    highlights: ['Ratargul boat ride', 'Bichanakandi stone river', 'Best June – October'],
    inclusions: ['1 night hotel', 'Breakfast', 'Microbus both days', 'Ratargul & Bichanakandi boats', 'Guide'],
    exclusions: ['Transport from Dhaka', 'Lunch & dinner', ...COMMON_EXCL],
    itinerary: [
      { day: 1, title: 'Ratargul', details: 'Drive to Motorghat, country boat through the flooded forest, watchtower view, evening in the city.' },
      { day: 2, title: 'Bichanakandi', details: 'Drive to Hadarpar, boat to Bichanakandi, back to the city by late afternoon.' },
    ],
  },
  {
    slug: 'rangamati-kaptai-lake-escape-3d2n', dest: 'rangamati', title: 'Rangamati Kaptai Lake Escape', days: 3, nights: 2, price: 7200, featured: true,
    summary: 'Two nights on Kaptai Lake with a boat day to Shuvolong, an island lunch and the hanging bridge at sunset.',
    highlights: ['Lake-view stay', 'Shuvolong boat day', 'Island lunch', 'Rajban Vihara'],
    inclusions: ['AC coach Dhaka ⇄ Rangamati', '2 nights cottage (twin share)', 'Daily breakfast', 'Engine boat for the lake day', 'Guide'],
    exclusions: ['Lunch & dinner', ...COMMON_EXCL],
    itinerary: [
      { day: 1, title: 'Arrive & hanging bridge', details: 'Morning arrival, check-in by the lake, Tribal Cultural Institute museum and sunset at the hanging bridge.' },
      { day: 2, title: 'Kaptai Lake by boat', details: 'Engine boat to the Shuvolong waterfall, lunch on a lake island, Rajban Vihara on the way back.' },
      { day: 3, title: 'Town & departure', details: 'Chakma handloom market at Tabalchhari, evening coach to Dhaka.' },
    ],
  },
  {
    slug: 'rangamati-kaptai-explorer-4d3n', dest: 'rangamati', title: 'Rangamati & Kaptai Explorer', days: 4, nights: 3, price: 10500, min: 2,
    summary: 'Rangamati\'s lake islands plus kayaking and the forest trail at Kaptai.',
    highlights: ['2 nights Rangamati + 1 night Kaptai', 'Kayaking', 'National park walk', 'Shuvolong waterfall'],
    inclusions: ['AC coach', '3 nights stay', 'Breakfast & dinner', 'Engine boat and kayaks', 'Guide'],
    exclusions: ['Lunch', ...COMMON_EXCL],
    itinerary: [
      { day: 1, title: 'Rangamati', details: 'Hanging bridge, the museum and Rajban Vihara.' },
      { day: 2, title: 'Lake day', details: 'Boat to Shuvolong and the lake islands.' },
      { day: 3, title: 'Kaptai', details: 'Drive to Kaptai, kayak on the southern lake, forest walk in the national park.' },
      { day: 4, title: 'Return', details: 'Morning by the lake, coach back to Dhaka.' },
    ],
  },
];

export const reviews: { dest: string; pkg?: string; name: string; city: string; rating: number; comment: string }[] = [
  { dest: 'coxs-bazar', pkg: 'coxs-bazar-beach-escape-3d2n', name: 'Nusrat J.', city: 'Dhaka', rating: 5, comment: 'The plan showed every cost upfront and the Marine Drive day was the highlight. Booking took two minutes.' },
  { dest: 'sajek-valley', pkg: 'sajek-valley-cloud-tour-3d2n', name: 'Tanvir A.', city: 'Chattogram', rating: 5, comment: 'Loved that it warned us about the convoy timing — we planned around it and caught sunrise at Konglak.' },
  { dest: 'saint-martin', pkg: 'saint-martin-coral-island-3d2n', name: 'Farhana R.', city: 'Sylhet', rating: 4, comment: 'It caught that my ship ticket had no QR travel pass before I paid. The cottage on the west beach was lovely.' },
  { dest: 'bandarban', pkg: 'bandarban-hills-explorer-3d2n', name: 'Arif H.', city: 'Khulna', rating: 5, comment: 'Nilgiri above the clouds was unreal. The guide and jeep were exactly as listed.' },
  { dest: 'coxs-bazar', name: 'Sadia K.', city: 'Rajshahi', rating: 4, comment: 'Asked in Bangla and got a full family plan within budget. Would use again.' },
  { dest: 'bandarban', pkg: 'boga-lake-keokradong-trek-4d3n', name: 'Rakib M.', city: 'Dhaka', rating: 5, comment: 'Permits and guide were handled — we just had to walk. Boga Lake at night is magical.' },
  { dest: 'sylhet', pkg: 'sylhet-tea-and-rivers-3d2n', name: 'Mehnaz T.', city: 'Dhaka', rating: 5, comment: 'Lalakhal\'s water really is that colour. The plan warned us Ratargul is dry in winter, so we did Jaflong instead.' },
  { dest: 'rangamati', pkg: 'rangamati-kaptai-lake-escape-3d2n', name: 'Imran S.', city: 'Chattogram', rating: 5, comment: 'Two hours from Chattogram and a whole day on the lake. The island lunch was the best meal of the trip.' },
];

export const settings: Record<string, unknown> = {
  site: {
    name: 'Sagar Pahar',
    tagline: 'AI travel agent for Bangladesh',
    description:
      "Plan, check and book trips to Cox's Bazar, Saint Martin, Sajek, Bandarban, Sylhet and Rangamati in one conversation — with real seasonal rules, transparent prices and nothing booked without your approval.",
  },
  contact: {
    phone: '+880 1700-000000',
    email: 'support@sagarpahar.omei.app',
    address: 'Dhanmondi, Dhaka 1209, Bangladesh',
    hours: 'Saturday – Thursday, 9:00 AM – 9:00 PM',
  },
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    linkedin: 'https://linkedin.com/',
  },
  home: {
    heroKicker: 'Agentic AI travel for Bangladesh',
    heroTitle: 'Plan your trip to',
    heroSubtitle: 'AI-planned, rule-aware and approval-controlled — in one conversation.',
    announcement:
      'Saint Martin is open 1 Nov – 15 Mar with overnight stays all season (QR travel pass + Tk100 fee). Sajek is closed to tourists since 11 Oct — no reopening date yet.',
  },
  footer: {
    about:
      'Sagar Pahar is an AI travel agent for Bangladesh — from the sea (sagar) to the hills (pahar). We plan rule-checked trips and book only what you approve.',
    disclaimer: 'SE331 Capstone prototype — sample listings and reviews, simulated (sandbox) payments.',
  },
};
