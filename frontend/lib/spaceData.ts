export interface PlanetImage {
  url: string;
  caption: string;
  mission: string;
  credit: string;
  type: "Photograph" | "Enhanced Color" | "Artist Concept";
}

export interface PlanetMission {
  name: string;
  status: "Completed" | "Active" | "Planned";
  discovery: string;
}

export interface PlanetQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PlanetInfo {
  slug: string;
  name: string;
  order: number;
  classification: string;
  tagline: string;
  description: string;
  distanceFromSun: string;
  orbitalPeriod: string;
  dayLength: string;
  moons: string;
  diameter: string;
  mass: string;
  gravity: string;
  temperature: string;
  atmosphere: string;
  composition: string;
  earthComparison: {
    diameterRatio: number;
    gravityRatio: number;
  };
  heroImage: PlanetImage;
  gallery: PlanetImage[];
  missionDetails: PlanetMission[];
  exploringNow: string;
  quiz: PlanetQuizQuestion[];
  facts: string[];
  missions: string[];
  color: string;
  glowColor: string;
  orbitDurationSec: number;
  sizePx: number;
  hasRing?: boolean;
}

export const PLANETS: PlanetInfo[] = [
  {
    slug: "mercury",
    name: "Mercury",
    order: 1,
    classification: "Terrestrial Planet",
    tagline: "The Swift Innermost World",
    description:
      "The smallest planet in our solar system and closest to the Sun, with extreme temperature swings and a heavily cratered surface.",
    distanceFromSun: "57.9 million km",
    orbitalPeriod: "88 Earth days",
    dayLength: "59 Earth days",
    moons: "0",
    diameter: "4,879 km",
    mass: "3.30 × 10²³ kg",
    gravity: "3.7 m/s²",
    temperature: "-180°C to 430°C",
    atmosphere: "Ultra-thin exosphere (oxygen, sodium, hydrogen, helium, potassium)",
    composition: "Massive iron-nickel core (~85% of radius) with a thin silicate mantle and crust",
    facts: [
      "A solar day on Mercury (sunrise to sunrise) lasts 176 Earth days—twice as long as its 88-day year.",
      "Despite being closest to the Sun, permanently shadowed craters near its poles harbor water ice.",
      "Mercury's iron core generates a weak magnetic field about 1% as strong as Earth's.",
    ],
    missions: ["Mariner 10", "MESSENGER", "BepiColombo"],
    earthComparison: { diameterRatio: 0.38, gravityRatio: 0.38 },
    heroImage: {
      url: "https://images-assets.nasa.gov/image/PIA13477/PIA13477~medium.jpg",
      caption: "Long scarps on Mercury's cratered surface revealed by MESSENGER.",
      mission: "MESSENGER",
      credit: "NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",
      type: "Photograph",
    },
    gallery: [
      {
        url: "https://images-assets.nasa.gov/image/PIA13477/PIA13477~medium.jpg",
        caption: "Long scarps on Mercury's surface showing tectonic contraction.",
        mission: "MESSENGER",
        credit: "NASA/JHUAPL/Carnegie Institution",
        type: "Photograph",
      },
      {
        url: "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001918/GSFC_20171208_Archive_e001918~medium.jpg",
        caption: "Looking toward Mercury's horizon from orbit.",
        mission: "MESSENGER",
        credit: "NASA/GSFC",
        type: "Photograph",
      },
    ],
    missionDetails: [
      { name: "Mariner 10", status: "Completed", discovery: "First spacecraft to photograph Mercury and detect its weak magnetic field." },
      { name: "MESSENGER", status: "Completed", discovery: "Mapped 100% of Mercury's surface and confirmed water ice in polar craters." },
      { name: "BepiColombo", status: "Active", discovery: "En route to enter Mercury orbit to study its core, magnetosphere, and exosphere." },
    ],
    exploringNow: "BepiColombo is investigating why Mercury has such a massive iron core and how its magnetosphere interacts with intense solar wind.",
    quiz: [
      { question: "How long is one Mercury year?", options: ["88 Earth days", "365 Earth days", "225 Earth days"], correctIndex: 0, explanation: "Mercury orbits the Sun in just 88 Earth days—the fastest of any planet." },
      { question: "What did MESSENGER confirm inside Mercury's shadowed polar craters?", options: ["Liquid lava", "Water ice", "Thick nitrogen"], correctIndex: 1, explanation: "Permanently shadowed craters near Mercury's poles stay cold enough to preserve water ice." },
      { question: "Which mission is currently en route to Mercury?", options: ["Cassini", "BepiColombo", "Juno"], correctIndex: 1, explanation: "BepiColombo (ESA/JAXA) is an active mission cruising toward Mercury." },
    ],
    color: "from-slate-300 to-stone-500",
    glowColor: "rgba(203, 213, 225, 0.45)",
    orbitDurationSec: 12,
    sizePx: 10,
  },
  {
    slug: "venus",
    name: "Venus",
    order: 2,
    classification: "Terrestrial Planet",
    tagline: "The Shrouded Greenhouse",
    description:
      "Earth's near-twin in size, wrapped in a thick carbon dioxide atmosphere that traps heat and makes it the hottest planet.",
    distanceFromSun: "108.2 million km",
    orbitalPeriod: "225 Earth days",
    dayLength: "243 Earth days",
    moons: "0",
    diameter: "12,104 km",
    mass: "4.87 × 10²⁴ kg",
    gravity: "8.87 m/s²",
    temperature: "~465°C (surface)",
    atmosphere: "Dense 96.5% CO₂ and 3.5% N₂ with sulfuric acid cloud decks",
    composition: "Iron core, rocky silicate mantle, and volcanic basaltic crust",
    facts: [
      "Venus rotates backward (retrograde) compared to most planets, so the Sun rises in the west.",
      "Runaway greenhouse warming makes Venus hotter than Mercury, hot enough to melt lead.",
      "Surface atmospheric pressure on Venus is ~92 times Earth's—equivalent to 900 m underwater.",
    ],
    missions: ["Venera", "Magellan", "Akatsuki", "DAVINCI (Planned)", "VERITAS (Planned)"],
    earthComparison: { diameterRatio: 0.95, gravityRatio: 0.90 },
    heroImage: {
      url: "https://images-assets.nasa.gov/image/iss006e48523/iss006e48523~medium.jpg",
      caption: "Venus and the crescent Moon photographed from the International Space Station.",
      mission: "ISS Expedition 6",
      credit: "NASA/ISS",
      type: "Photograph",
    },
    gallery: [
      {
        url: "https://images-assets.nasa.gov/image/iss006e48523/iss006e48523~medium.jpg",
        caption: "Venus visible above Earth's horizon alongside the crescent Moon.",
        mission: "ISS Expedition 6",
        credit: "NASA",
        type: "Photograph",
      },
    ],
    missionDetails: [
      { name: "Magellan", status: "Completed", discovery: "Mapped 98% of Venus's volcanic surface using radar through its thick clouds." },
      { name: "Akatsuki", status: "Active", discovery: "Studying Venus's super-rotating atmosphere and cloud-top dynamics." },
      { name: "DAVINCI & VERITAS", status: "Planned", discovery: "Upcoming NASA missions to descend through Venus's atmosphere and map surface geology." },
    ],
    exploringNow: "Scientists are investigating whether Venus once had liquid oceans and whether volcanic activity continues today.",
    quiz: [
      { question: "Why is Venus hotter than Mercury?", options: ["It is closer to the Sun", "Runaway CO₂ greenhouse effect", "It has no atmosphere"], correctIndex: 1, explanation: "Venus's dense carbon dioxide atmosphere traps heat, raising surface temperatures to ~465°C." },
      { question: "How does Venus rotate?", options: ["Backward (retrograde)", "Faster than Jupiter", "It does not rotate"], correctIndex: 0, explanation: "Venus spins backward compared to most planets, so the Sun rises in the west." },
      { question: "Which NASA mission mapped Venus's surface with radar?", options: ["Magellan", "Voyager 2", "MESSENGER"], correctIndex: 0, explanation: "Magellan used synthetic aperture radar to peer through Venus's thick clouds." },
    ],
    color: "from-amber-200 to-orange-400",
    glowColor: "rgba(251, 191, 36, 0.45)",
    orbitDurationSec: 18,
    sizePx: 14,
  },
  {
    slug: "earth",
    name: "Earth",
    order: 3,
    classification: "Terrestrial Planet",
    tagline: "Our Pale Blue Dot",
    description:
      "The only known world harboring liquid surface oceans and life, protected by a dynamic magnetosphere.",
    distanceFromSun: "149.6 million km",
    orbitalPeriod: "365.25 days",
    dayLength: "24 hours",
    moons: "1",
    diameter: "12,742 km",
    mass: "5.97 × 10²⁴ kg",
    gravity: "9.81 m/s²",
    temperature: "~15°C (global mean)",
    atmosphere: "78% nitrogen, 21% oxygen, 0.9% argon, and trace CO₂ & water vapor",
    composition: "Liquid outer iron core, solid inner core, silicate mantle, and tectonic crust",
    facts: [
      "Earth's 23.4° axial tilt drives our seasons and moderates global climate.",
      "About 71% of Earth's surface is covered by liquid water oceans.",
      "Earth's magnetosphere deflects charged solar wind particles, protecting the atmosphere.",
    ],
    missions: ["Landsat", "Terra", "Aqua", "DSCOVR", "ISS"],
    earthComparison: { diameterRatio: 1.0, gravityRatio: 1.0 },
    heroImage: {
      url: "https://images-assets.nasa.gov/image/PIA14886/PIA14886~medium.jpg",
      caption: "Earth-class planetary comparison from NASA's Exoplanet Exploration Program.",
      mission: "NASA Kepler / JPL",
      credit: "NASA/JPL-Caltech",
      type: "Artist Concept",
    },
    gallery: [
      {
        url: "https://images-assets.nasa.gov/image/PIA14886/PIA14886~medium.jpg",
        caption: "Comparing Earth-sized worlds discovered by Kepler.",
        mission: "Kepler",
        credit: "NASA/JPL-Caltech",
        type: "Artist Concept",
      },
      {
        url: "https://images-assets.nasa.gov/image/PIA20698/PIA20698~medium.jpg",
        caption: "Artist concept of Earth-sized exoplanets.",
        mission: "K2",
        credit: "NASA/Ames/JPL-Caltech",
        type: "Artist Concept",
      },
    ],
    missionDetails: [
      { name: "Landsat Program", status: "Active", discovery: "Continuous multi-decade satellite record of Earth's land, forests, and glaciers." },
      { name: "DSCOVR", status: "Active", discovery: "Monitors real-time solar wind and captures full-disk sunlit Earth imagery." },
      { name: "International Space Station", status: "Active", discovery: "Orbital laboratory advancing microgravity research and Earth observation." },
    ],
    exploringNow: "NASA Earth-observing satellites track sea-level rise, atmospheric carbon, and extreme weather patterns in real time.",
    quiz: [
      { question: "What percentage of Earth's surface is covered by liquid water?", options: ["About 30%", "About 71%", "About 95%"], correctIndex: 1, explanation: "Oceans cover roughly 71% of Earth's surface." },
      { question: "What protects Earth's atmosphere from solar wind?", options: ["Its magnetosphere", "Its rings", "Lunar gravity"], correctIndex: 0, explanation: "Earth's magnetic field deflects charged solar wind particles." },
      { question: "What causes Earth's seasons?", options: ["Distance from the Sun", "23.4° axial tilt", "Ocean tides"], correctIndex: 1, explanation: "Earth's 23.4° axial tilt changes how much sunlight each hemisphere receives." },
    ],
    color: "from-sky-400 to-blue-700",
    glowColor: "rgba(56, 189, 248, 0.55)",
    orbitDurationSec: 24,
    sizePx: 15,
  },
  {
    slug: "mars",
    name: "Mars",
    order: 4,
    classification: "Terrestrial Planet",
    tagline: "The Red Frontier",
    description:
      "A cold desert world with towering volcanoes, deep canyons, and polar ice caps—currently explored by active NASA rovers.",
    distanceFromSun: "227.9 million km",
    orbitalPeriod: "687 Earth days",
    dayLength: "24.6 hours",
    moons: "2",
    diameter: "6,779 km",
    mass: "6.42 × 10²³ kg",
    gravity: "3.72 m/s²",
    temperature: "-125°C to 20°C (mean -65°C)",
    atmosphere: "Thin 95% CO₂, 2.6% N₂, 1.9% argon",
    composition: "Iron-nickel-sulfur core, silicate mantle, and iron-oxide-rich dusty crust",
    facts: [
      "Olympus Mons on Mars is the tallest volcano in the solar system—nearly three times the height of Mount Everest.",
      "Valles Marineris is a canyon system stretching over 4,000 km across the Martian equator.",
      "Mars has two small, irregularly shaped moons: Phobos and Deimos.",
    ],
    missions: ["Viking", "Curiosity", "Perseverance", "Ingenuity", "Mars Reconnaissance Orbiter"],
    earthComparison: { diameterRatio: 0.53, gravityRatio: 0.38 },
    heroImage: {
      url: "https://images-assets.nasa.gov/image/PIA01253/PIA01253~medium.jpg",
      caption: "Springtime on Mars captured by the Hubble Space Telescope.",
      mission: "Hubble Space Telescope",
      credit: "NASA/STScI",
      type: "Photograph",
    },
    gallery: [
      {
        url: "https://images-assets.nasa.gov/image/PIA01253/PIA01253~medium.jpg",
        caption: "Hubble's sharp view of Mars showing polar ice caps and dust.",
        mission: "Hubble Space Telescope",
        credit: "NASA/STScI",
        type: "Photograph",
      },
      {
        url: "https://images-assets.nasa.gov/image/S91-32389/S91-32389~medium.jpg",
        caption: "Composite Hubble Space Telescope image of Mars.",
        mission: "Hubble Space Telescope",
        credit: "NASA/STScI",
        type: "Photograph",
      },
    ],
    missionDetails: [
      { name: "Viking 1 & 2", status: "Completed", discovery: "First successful long-term landers on Mars, capturing surface panoramas." },
      { name: "Curiosity", status: "Active", discovery: "Found evidence that Gale Crater once held habitable freshwater lakes." },
      { name: "Perseverance", status: "Active", discovery: "Exploring Jezero Crater's ancient river delta and caching rock samples." },
    ],
    exploringNow: "Perseverance is analyzing ancient lakebed sediments for biosignatures while preparing samples for future Mars Sample Return.",
    quiz: [
      { question: "What is the tallest volcano on Mars?", options: ["Mauna Kea", "Olympus Mons", "Valles Marineris"], correctIndex: 1, explanation: "Olympus Mons rises nearly three times higher than Mount Everest." },
      { question: "Where is NASA's Perseverance rover exploring?", options: ["Jezero Crater", "Tycho Crater", "Mare Tranquillitatis"], correctIndex: 0, explanation: "Perseverance landed in Jezero Crater, an ancient lakebed." },
      { question: "How many moons does Mars have?", options: ["0", "2", "4"], correctIndex: 1, explanation: "Mars has two small moons: Phobos and Deimos." },
    ],
    color: "from-orange-400 to-red-700",
    glowColor: "rgba(248, 113, 113, 0.5)",
    orbitDurationSec: 32,
    sizePx: 12,
  },
  {
    slug: "jupiter",
    name: "Jupiter",
    order: 5,
    classification: "Gas Giant",
    tagline: "King of the Planets",
    description:
      "The largest planet in the solar system, a gas giant famous for its Great Red Spot storm and dozens of icy moons.",
    distanceFromSun: "778.5 million km",
    orbitalPeriod: "11.86 Earth years",
    dayLength: "9.9 hours",
    moons: "95",
    diameter: "139,820 km",
    mass: "1.90 × 10²⁷ kg",
    gravity: "24.79 m/s²",
    temperature: "-110°C (cloud tops)",
    atmosphere: "Deep ~90% hydrogen and ~10% helium with ammonia & methane clouds",
    composition: "Gas giant of molecular hydrogen surrounding metallic hydrogen and a dense core",
    facts: [
      "Jupiter's Great Red Spot is a giant anticyclonic storm larger than Earth that has raged for centuries.",
      "It has the shortest day of any planet in the solar system, spinning once every ~9.9 hours.",
      "Its four largest Galilean moons—Io, Europa, Ganymede, and Callisto—were discovered in 1610.",
    ],
    missions: ["Pioneer 10/11", "Voyager 1/2", "Galileo", "Juno", "Europa Clipper"],
    earthComparison: { diameterRatio: 10.97, gravityRatio: 2.53 },
    heroImage: {
      url: "https://images-assets.nasa.gov/image/A79-7021/A79-7021~medium.jpg",
      caption: "Jupiter's icy moon Europa captured during Voyager 1's historic flyby.",
      mission: "Voyager 1",
      credit: "NASA/JPL",
      type: "Photograph",
    },
    gallery: [
      {
        url: "https://images-assets.nasa.gov/image/A79-7021/A79-7021~medium.jpg",
        caption: "Europa, one of Jupiter's four Galilean moons, photographed by Voyager 1.",
        mission: "Voyager 1",
        credit: "NASA/JPL",
        type: "Photograph",
      },
    ],
    missionDetails: [
      { name: "Voyager 1 & 2", status: "Completed", discovery: "Discovered Jupiter's faint ring system and active volcanism on Io." },
      { name: "Juno", status: "Active", discovery: "Probing Jupiter's deep interior, polar cyclones, and magnetic field." },
      { name: "Europa Clipper", status: "Active", discovery: "En route to investigate whether Europa's subsurface ocean can support life." },
    ],
    exploringNow: "Juno is mapping Jupiter's deep atmospheric water abundance while Europa Clipper prepares to study Europa's icy shell.",
    quiz: [
      { question: "How long is one day on Jupiter?", options: ["~9.9 hours", "~24 hours", "~59 days"], correctIndex: 0, explanation: "Jupiter has the fastest rotation of any planet, completing a spin in under 10 hours." },
      { question: "What is Jupiter's Great Red Spot?", options: ["A volcano", "A giant storm", "An impact crater"], correctIndex: 1, explanation: "It is an anticyclonic storm larger than Earth that has persisted for centuries." },
      { question: "Which mission is studying Jupiter's polar cyclones?", options: ["Juno", "MESSENGER", "Viking"], correctIndex: 0, explanation: "NASA's Juno spacecraft has been orbiting Jupiter since 2016." },
    ],
    color: "from-amber-300 via-orange-300 to-amber-700",
    glowColor: "rgba(245, 158, 11, 0.45)",
    orbitDurationSec: 44,
    sizePx: 24,
  },
  {
    slug: "saturn",
    name: "Saturn",
    order: 6,
    classification: "Gas Giant",
    tagline: "The Ringed Jewel",
    description:
      "A gas giant adorned with a breathtaking system of icy rings and home to intriguing moons like Titan and Enceladus.",
    distanceFromSun: "1.43 billion km",
    orbitalPeriod: "29.45 Earth years",
    dayLength: "10.7 hours",
    moons: "146",
    diameter: "116,460 km",
    mass: "5.68 × 10²⁶ kg",
    gravity: "10.44 m/s²",
    temperature: "-140°C (cloud tops)",
    atmosphere: "Mostly hydrogen (~96%) and helium (~3%) with ammonia ice clouds",
    composition: "Gas giant with a metallic hydrogen layer and a rocky-ice core",
    facts: [
      "Saturn's average density is lower than liquid water (0.687 g/cm³).",
      "Its iconic ring system spans ~282,000 km across yet is often only tens of meters thick.",
      "Saturn's moon Enceladus erupts water-ice plumes from a subsurface ocean.",
    ],
    missions: ["Pioneer 11", "Voyager 1/2", "Cassini-Huygens", "Dragonfly (Planned)"],
    earthComparison: { diameterRatio: 9.14, gravityRatio: 1.06 },
    heroImage: {
      url: "https://images-assets.nasa.gov/image/GSFC_20220520_M14162_SaturnMoons/GSFC_20220520_M14162_SaturnMoons~medium.jpg",
      caption: "Saturn and its icy moons—including Titan and Enceladus.",
      mission: "NASA Goddard",
      credit: "NASA/GSFC",
      type: "Artist Concept",
    },
    gallery: [
      {
        url: "https://images-assets.nasa.gov/image/GSFC_20220520_M14162_SaturnMoons/GSFC_20220520_M14162_SaturnMoons~medium.jpg",
        caption: "Visualization of Saturn's ring system and key moons.",
        mission: "NASA Goddard",
        credit: "NASA/GSFC",
        type: "Artist Concept",
      },
    ],
    missionDetails: [
      { name: "Cassini-Huygens", status: "Completed", discovery: "Orbited Saturn for 13 years, discovering Enceladus's water plumes and Titan's methane lakes." },
      { name: "Dragonfly", status: "Planned", discovery: "A rotorcraft lander designed to fly across Saturn's moon Titan." },
    ],
    exploringNow: "NASA's upcoming Dragonfly mission will explore prebiotic chemistry on Titan's organic-rich surface.",
    quiz: [
      { question: "How does Saturn's average density compare to water?", options: ["Lower than water", "10x denser than water", "Same as iron"], correctIndex: 0, explanation: "Saturn's average density is 0.687 g/cm³, making it less dense than liquid water." },
      { question: "Which Saturn moon erupts water-ice plumes?", options: ["Titan", "Enceladus", "Phobos"], correctIndex: 1, explanation: "Cassini discovered geysers of water vapor and ice erupting from Enceladus's south pole." },
      { question: "Which spacecraft orbited Saturn for 13 years?", options: ["Cassini", "Magellan", "New Horizons"], correctIndex: 0, explanation: "Cassini studied Saturn from 2004 until its Grand Finale in 2017." },
    ],
    color: "from-yellow-200 to-amber-500",
    glowColor: "rgba(253, 224, 71, 0.45)",
    orbitDurationSec: 56,
    sizePx: 20,
    hasRing: true,
  },
  {
    slug: "uranus",
    name: "Uranus",
    order: 7,
    classification: "Ice Giant",
    tagline: "The Tilted Ice Giant",
    description:
      "An ice giant that rotates on its side, giving it extreme 42-year-long seasons and a pale cyan methane-rich atmosphere.",
    distanceFromSun: "2.87 billion km",
    orbitalPeriod: "84 Earth years",
    dayLength: "17.2 hours",
    moons: "28",
    diameter: "50,724 km",
    mass: "8.68 × 10²⁵ kg",
    gravity: "8.87 m/s²",
    temperature: "-195°C (cloud tops)",
    atmosphere: "Hydrogen (~83%), helium (~15%), and methane (~2.3%, giving its cyan hue)",
    composition: "Ice giant with a hot, dense mantle of water, ammonia, and methane ices",
    facts: [
      "Uranus is tilted ~98° on its side, likely due to a giant ancient collision.",
      "It has 13 faint rings and 28 known moons named after Shakespeare and Alexander Pope characters.",
      "Voyager 2 is the only spacecraft to have visited Uranus, flying past in January 1986.",
    ],
    missions: ["Voyager 2"],
    earthComparison: { diameterRatio: 3.98, gravityRatio: 0.90 },
    heroImage: {
      url: "https://images-assets.nasa.gov/image/PIA01282/PIA01282~medium.jpg",
      caption: "Hubble Space Telescope observation of Uranus, its faint rings, and moons.",
      mission: "Hubble Space Telescope",
      credit: "NASA/JPL/STScI",
      type: "Enhanced Color",
    },
    gallery: [
      {
        url: "https://images-assets.nasa.gov/image/PIA01282/PIA01282~medium.jpg",
        caption: "Hubble view of Uranus's tilted ring system and atmospheric bands.",
        mission: "Hubble Space Telescope",
        credit: "NASA/JPL/STScI",
        type: "Enhanced Color",
      },
      {
        url: "https://images-assets.nasa.gov/image/PIA01360/PIA01360~medium.jpg",
        caption: "Voyager 2 view looking toward Uranus's pole of rotation.",
        mission: "Voyager 2",
        credit: "NASA/JPL",
        type: "Enhanced Color",
      },
    ],
    missionDetails: [
      { name: "Voyager 2", status: "Completed", discovery: "Only spacecraft to visit Uranus (1986), discovering 10 new moons and two rings." },
    ],
    exploringNow: "Planetary scientists have prioritized a future Uranus Orbiter & Probe to study ice-giant interiors and extreme axial tilt.",
    quiz: [
      { question: "What is unusual about Uranus's rotation?", options: ["It spins sideways (~98° tilt)", "It spins once per year", "It has no spin"], correctIndex: 0, explanation: "Uranus's ~98° axial tilt causes extreme 42-year-long seasons." },
      { question: "Which gas gives Uranus its cyan-blue color?", options: ["Oxygen", "Methane", "Sulfur"], correctIndex: 1, explanation: "Methane in the upper atmosphere absorbs red light and reflects blue-green wavelengths." },
      { question: "How many spacecraft have visited Uranus?", options: ["1 (Voyager 2)", "5", "0"], correctIndex: 0, explanation: "Voyager 2 flew past Uranus in January 1986." },
    ],
    color: "from-cyan-200 to-teal-500",
    glowColor: "rgba(34, 211, 238, 0.45)",
    orbitDurationSec: 68,
    sizePx: 16,
  },
  {
    slug: "neptune",
    name: "Neptune",
    order: 8,
    classification: "Ice Giant",
    tagline: "The Windy Outer Giant",
    description:
      "The farthest known major planet, swept by supersonic winds in a deep cobalt-blue atmosphere.",
    distanceFromSun: "4.50 billion km",
    orbitalPeriod: "164.8 Earth years",
    dayLength: "16.1 hours",
    moons: "16",
    diameter: "49,244 km",
    mass: "1.02 × 10²⁶ kg",
    gravity: "11.15 m/s²",
    temperature: "-200°C (cloud tops)",
    atmosphere: "Hydrogen (~80%), helium (~19%), and methane (~1.5%)",
    composition: "Ice giant with a superionic water-ammonia-methane mantle and rocky core",
    facts: [
      "Neptune was the first planet discovered through mathematical prediction (1846) rather than empirical sky surveys.",
      "It hosts the fastest sustained winds in the solar system, exceeding 2,000 km/h.",
      "Its largest moon, Triton, orbits backward and erupts nitrogen geysers.",
    ],
    missions: ["Voyager 2"],
    earthComparison: { diameterRatio: 3.86, gravityRatio: 1.14 },
    heroImage: {
      url: "https://images-assets.nasa.gov/image/PIA02220/PIA02220~medium.jpg",
      caption: "Neptune's dynamic cloud bands and shadows captured by Voyager 2.",
      mission: "Voyager 2",
      credit: "NASA/JPL",
      type: "Photograph",
    },
    gallery: [
      {
        url: "https://images-assets.nasa.gov/image/PIA02220/PIA02220~medium.jpg",
        caption: "Voyager 2 close-up of Neptune's high-altitude clouds.",
        mission: "Voyager 2",
        credit: "NASA/JPL",
        type: "Photograph",
      },
    ],
    missionDetails: [
      { name: "Voyager 2", status: "Completed", discovery: "Discovered Neptune's Great Dark Spot, supersonic winds, and nitrogen geysers on Triton." },
    ],
    exploringNow: "Using JWST and Hubble, astronomers track Neptune's vanishing cloud decks and study Triton's potential subsurface ocean.",
    quiz: [
      { question: "How was Neptune first discovered in 1846?", options: ["Mathematical prediction", "Naked-eye sighting", "Radio telescope"], correctIndex: 0, explanation: "Astronomers predicted Neptune's position from gravitational tugs on Uranus." },
      { question: "How fast can Neptune's winds blow?", options: ["Over 2,000 km/h", "100 km/h", "50 km/h"], correctIndex: 0, explanation: "Neptune has the fastest sustained winds in the solar system." },
      { question: "What is unusual about Neptune's largest moon, Triton?", options: ["It orbits backward", "It is larger than Jupiter", "It has no ice"], correctIndex: 0, explanation: "Triton has a retrograde orbit, suggesting it is a captured Kuiper Belt object." },
    ],
    color: "from-blue-400 to-indigo-800",
    glowColor: "rgba(99, 102, 241, 0.5)",
    orbitDurationSec: 80,
    sizePx: 16,
  },
];

export interface ExplorationPreview {
  title: string;
  description: string;
  href: string;
  badge: string;
  accent: string;
}

export const EXPLORATION_PREVIEWS: ExplorationPreview[] = [
  {
    title: "Explore the Universe",
    description:
      "Journey through galaxies, nebulae, and cosmic scales beyond our solar neighborhood.",
    href: "/universe",
    badge: "Cosmos",
    accent: "from-purple-500/20 to-indigo-500/5 border-purple-500/30",
  },
  {
    title: "Discover Space Missions",
    description:
      "Track historic and active robotic expeditions across the Moon, Mars, and deep space.",
    href: "/missions",
    badge: "Missions",
    accent: "from-sky-500/20 to-blue-500/5 border-sky-500/30",
  },
  {
    title: "Track Near-Earth Asteroids",
    description:
      "Monitor asteroid trajectories, close approaches, and planetary defense data.",
    href: "/asteroids",
    badge: "NeoWs",
    accent: "from-amber-500/20 to-orange-500/5 border-amber-500/30",
  },
  {
    title: "Discover the Latest in Space",
    description:
      "View NASA's live Astronomy Picture of the Day with video playback and Hindi translation.",
    href: "/discoveries",
    badge: "Live APOD",
    accent: "from-cyan-500/20 to-sky-500/5 border-cyan-500/30",
  },
  {
    title: "Meet Your AI Space Assistant",
    description:
      "Ask astronomy questions and get source-backed answers powered by upcoming RAG.",
    href: "/assistant",
    badge: "AI RAG",
    accent: "from-fuchsia-500/20 to-purple-500/5 border-fuchsia-500/30",
  },
  {
    title: "Enter the Research Center",
    description:
      "Explore curated astrophysics papers, mission logs, and structured scientific notes.",
    href: "/research",
    badge: "Research",
    accent: "from-emerald-500/20 to-teal-500/5 border-emerald-500/30",
  },
];
