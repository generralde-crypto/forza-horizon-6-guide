export const interactiveMapSummary = [
  'Essential map tool — third-party interactive maps help completionists track every collectible.',
  'Pinpoint rare finds — locate all 14 Treasure Cars and 200 Bonus Boards without aimless driving.',
  'Japan-only activities — filter touge races, food delivery jobs, and drift zones on one screen.',
  'Tune for terrain — some boards need high ground clearance; rooftop boards need speed builds.',
]

export const collectiblesTable = [
  { type: 'Treasure Cars', count: 14, reward: 'Rare classic vehicles', filter: 'Discoveries' },
  { type: 'Bonus Boards (Fast Travel)', count: 50, reward: 'Lower fast travel cost', filter: 'Collectibles' },
  { type: 'Bonus Boards (XP)', count: 150, reward: 'Player level progress', filter: 'Collectibles' },
  { type: 'Touge Race Events', count: 25, reward: 'Street racing renown', filter: 'Racing' },
  { type: 'Food Delivery Jobs', count: 40, reward: 'Credits and unique outfits', filter: 'Stories' },
]

export const interactiveMapSections = [
  {
    id: 'using-maps',
    title: 'Using Interactive Maps & Locations',
    image: '/images/interactive-map/using-interactive-map.png',
    imageAlt: 'Forza Horizon 6 interactive map with collectible filters on a second screen',
    body: 'Sync your in-game progress with a digital map on a phone or second monitor. Hide all icons, then toggle one category at a time — Treasure Cars, Bonus Boards, or speed traps — and zoom to exact coordinates. Mark icons as found after you collect them to track completion across Japan efficiently.',
    subsections: [
      {
        title: 'Filtering the Full Map',
        body: 'Casual players can leave every icon visible for organic discovery. Completionists should filter one category at a time. When hunting collectibles, turn off racing events and PR Stunts so dense city markers do not hide boards tucked between buildings.',
      },
      {
        title: 'Speed Traps & Speed Zones',
        body: 'Japan’s narrow, winding roads make high-speed entries difficult. Interactive maps help you spot long straights leading into speed zones so you can build momentum before the start gate — especially useful for PR Stunt setup runs.',
      },
      {
        title: 'Drift Zone Locations',
        body: 'Drift zones are among the most searched pins. Maps highlight mountain hairpins ideal for high scores. Community reports point to the northern mountains for the longest chained drift sections — best tackled with a tuned RWD build.',
      },
    ],
    tip: 'Keep the interactive map open on mobile or a second screen. Hiding completed icons prevents backtracking and saves hours of blind driving.',
  },
  {
    id: 'japan-map',
    title: 'Japan Map: Size & Setting',
    image: '/images/interactive-map/japan-map-details.png',
    imageAlt: 'Forza Horizon 6 Japan open world map with cities, mountains, and coastal roads',
    body: 'FH6 is set entirely in a fictionalized Japan with dramatic elevation, dense cities, and mountain touge roads. Region-specific activities include touge races and timed food delivery runs. Learning the layout early is key to dominating the Horizon Festival.',
    subsections: [
      {
        title: 'Navigating Map Scale',
        body: 'Compared to FH5’s Mexico, Japan feels larger because of vertical terrain — stacked highways, tunnels, and ridgelines add layers to explore. Clear one region at a time: start in coastal cities for street races, then push inland toward mountains where off-road trails and hidden landmarks multiply.',
      },
      {
        title: 'Touge Race Event Locations',
        body: 'Touge races sit on tight mountain passes that demand precise braking and cornering. The highest concentration is in the central highlands. Use map filters to isolate them — they often overlap drift zone markers on the in-game map.',
      },
      {
        title: 'Food Delivery Job Locations',
        body: 'Timed delivery jobs scatter across urban cores and require smooth traffic weaving. Interactive maps mark pickup restaurants and drop-off zones so you can plan routes through alleyways and maximize credit payouts.',
      },
    ],
  },
  {
    id: 'bonus-boards',
    title: 'Finding All 200 Bonus Boards',
    body: 'Two hundred Bonus Boards hide under bridges, inside highway tunnels, and on city rooftops across varied terrain. Smashing them grants XP bonuses and gradually reduces fast travel cost to zero — a huge boost for late-game exploration.',
    subsections: [
      {
        title: 'Fast Travel Boards (50)',
        body: 'Prioritize the 50 fast-travel boards if you want free teleports quickly. Each board you hit lowers the credit cost of map travel. Many sit on tricky ledges, shipping containers, or elevated rail lines and need nearby hills as launch ramps.',
      },
      {
        title: 'XP Boards (150)',
        body: 'The remaining 150 boards feed early leveling and wheelspin income. They are often easier — along highways or behind rural shrines. Filter by region on an interactive map to clear an entire zone in one sweep.',
      },
    ],
    tip: 'Vehicle choice matters: high-clearance off-road builds reach rough terrain boards; supercars with speed tunes help rooftop boards reached via danger sign run-ups.',
  },
  {
    id: 'treasure-cars',
    title: 'All 14 Treasure Car Garage Locations',
    body: 'Each Treasure Car hides inside a purple rumor circle on the in-game map. Interactive tools narrow the search to exact coordinates so you are not wandering bamboo forests or remote peaks for hours.',
    subsections: [
      {
        title: 'Unlocking Treasure Car Rumors',
        body: 'Rumors unlock as you progress the campaign, buy player houses, or finish Horizon story chapters. Even if you know the garage coordinates from a web map, doors stay locked until the official rumor circle appears in-game.',
      },
      {
        title: 'Tuner Car Map Locations',
        body: 'Hidden tuner shops appear in cities and industrial zones. Discovering them unlocks exclusive visual parts and engine swaps unavailable in the standard Festival garage. Use Points of Interest filters on community maps to find them fast.',
      },
    ],
  },
  {
    id: 'hidden-spots',
    title: 'Why You Miss Hidden Map Locations',
    body: 'Most missed collectibles come from relying only on the in-game 3D map, which obscures items at different elevations. Wrong car builds for danger sign approaches and ignoring vertical layers in downtown areas leave many pins unreachable.',
    subsections: [
      {
        title: 'Limits of the In-Game Map',
        body: 'The 3D map looks stunning but hides boards under multi-level interchanges and tunnel networks. A flat 2D interactive map with coordinate tracking removes that ambiguity.',
      },
      {
        title: 'Danger Sign Approach Mistakes',
        body: 'A top-speed hypercar is not always best. If the run-up is dirt or mud, a rally-tuned AWD car often carries more speed into the jump. Check approach terrain on the map before committing.',
      },
      {
        title: 'Elevation in Festival & Downtown Areas',
        body: 'Japan’s vertical layout hides collectibles on rooftops, monorail tracks, and underground parking. If a pin shows on the map but you cannot see it, look up or down — elevation is Playground’s favorite hiding trick.',
      },
    ],
    tip: 'GPS routing often cannot tell surface streets from underground tunnels. If a route looks impossible, look for a nearby tunnel entrance.',
  },
]

export const interactiveMapFaq = [
  {
    question: 'Is Forza Horizon 6 set in Japan?',
    answer:
      'Yes. FH6 takes place in a large, detailed recreation of Japan with dense cities, touge mountain roads, and rural areas filled with shrines and collectibles.',
  },
  {
    question: 'How big is the FH6 map compared to FH5?',
    answer:
      'The Japan map is significantly larger than FH5’s Mexico in playable feel, mainly due to extreme verticality — layered highways and mountain ridges add depth beyond raw area.',
  },
  {
    question: 'Where are touge race events?',
    answer:
      'Most touge events cluster in the central and northern mountain regions. Filter Street Race categories on interactive maps to spot narrow downhill and uphill sections.',
  },
  {
    question: 'How do you unlock the full map?',
    answer:
      'Advance the early Horizon Festival campaign. After the intro showcase and your first outpost, the entire Japan map opens for free roam and collectible hunting.',
  },
  {
    question: 'Can you filter third-party interactive maps?',
    answer:
      'Yes. Community maps let you hide standard races and show only Treasure Cars, Bonus Boards, or danger signs — ideal for tracking 100% completion.',
  },
  {
    question: 'Are there hidden landmarks?',
    answer:
      'Absolutely. Expect bamboo groves, underground car meets, historic shrines, XP boards, and food delivery drop-offs tucked off the main roads.',
  },
]
