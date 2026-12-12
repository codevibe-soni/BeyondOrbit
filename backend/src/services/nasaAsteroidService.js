const NEOWS_FEED_URL = "https://api.nasa.gov/neo/rest/v1/feed";
const NEOWS_LOOKUP_URL = "https://api.nasa.gov/neo/rest/v1/neo";
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const MAX_RANGE_DAYS = 7;

const feedCache = new Map();
const detailCache = new Map();

function getTodayDateString() {
  return new Date().toISOString().split("T")[0];
}

export function validateDateRange(startDate, endDate) {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (startDate && !dateRegex.test(startDate)) {
    return "Invalid start_date format. Expected YYYY-MM-DD.";
  }
  if (endDate && !dateRegex.test(endDate)) {
    return "Invalid end_date format. Expected YYYY-MM-DD.";
  }

  const start = startDate || getTodayDateString();
  const end = endDate || start;

  const startMs = Date.parse(`${start}T00:00:00Z`);
  const endMs = Date.parse(`${end}T00:00:00Z`);

  if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
    return "Invalid date value.";
  }
  if (endMs < startMs) {
    return "end_date cannot be earlier than start_date.";
  }
  const diffDays = (endMs - startMs) / (1000 * 60 * 60 * 24);
  if (diffDays > MAX_RANGE_DAYS) {
    return `NASA NeoWs supports a maximum range of ${MAX_RANGE_DAYS} days.`;
  }

  return null;
}

function normalizeAsteroid(neo) {
  const approach = neo.close_approach_data?.[0] || {};
  const diamKm = neo.estimated_diameter?.kilometers || {};
  const diamM = neo.estimated_diameter?.meters || {};

  return {
    id: neo.id,
    name: neo.name,
    nasaJplUrl: neo.nasa_jpl_url || null,
    absoluteMagnitudeH: neo.absolute_magnitude_h ?? null,
    isPotentiallyHazardous: Boolean(neo.is_potentially_hazardous_asteroid),
    isSentryObject: Boolean(neo.is_sentry_object),
    estimatedDiameterKm: {
      min: Number(diamKm.estimated_diameter_min || 0),
      max: Number(diamKm.estimated_diameter_max || 0),
    },
    estimatedDiameterM: {
      min: Number(diamM.estimated_diameter_min || 0),
      max: Number(diamM.estimated_diameter_max || 0),
    },
    closeApproachDate: approach.close_approach_date || null,
    closeApproachDateFull: approach.close_approach_date_full || null,
    relativeVelocityKmh: Number(
      approach.relative_velocity?.kilometers_per_hour || 0
    ),
    missDistanceKm: Number(approach.miss_distance?.kilometers || 0),
    missDistanceLunar: Number(approach.miss_distance?.lunar || 0),
    orbitingBody: approach.orbiting_body || "Earth",
  };
}

export async function fetchAsteroidFeed({ startDate, endDate }) {
  const start = startDate || getTodayDateString();
  const end = endDate || start;
  const cacheKey = `${start}:${end}`;

  const cached = feedCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return { ...cached.payload, cached: true };
  }

  const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";
  const url = new URL(NEOWS_FEED_URL);
  url.searchParams.set("start_date", start);
  url.searchParams.set("end_date", end);
  url.searchParams.set("api_key", apiKey);

  const response = await fetch(url.toString());
  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    const msg =
      errBody?.error_message ||
      errBody?.error?.message ||
      `NASA NeoWs API responded with status ${response.status}.`;
    const err = new Error(msg);
    err.statusCode = response.status === 429 ? 429 : 502;
    throw err;
  }

  const raw = await response.json();
  const byDate = raw.near_earth_objects || {};
  const asteroids = Object.values(byDate).flat().map(normalizeAsteroid);

  const payload = {
    startDate: start,
    endDate: end,
    elementCount: raw.element_count ?? asteroids.length,
    lastUpdated: new Date().toISOString(),
    asteroids,
  };

  feedCache.set(cacheKey, { payload, timestamp: Date.now() });
  return { ...payload, cached: false };
}

export async function fetchAsteroidById(id) {
  if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) {
    const err = new Error("Invalid asteroid ID.");
    err.statusCode = 400;
    throw err;
  }

  const cached = detailCache.get(id);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return { data: cached.data, cached: true };
  }

  const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";
  const url = new URL(`${NEOWS_LOOKUP_URL}/${encodeURIComponent(id)}`);
  url.searchParams.set("api_key", apiKey);

  const response = await fetch(url.toString());
  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    const msg =
      errBody?.error_message ||
      errBody?.error?.message ||
      `NASA NeoWs lookup responded with status ${response.status}.`;
    const err = new Error(msg);
    err.statusCode = response.status === 404 ? 404 : 502;
    throw err;
  }

  const raw = await response.json();
  const base = normalizeAsteroid(raw);
  const orbital = raw.orbital_data || {};

  const data = {
    ...base,
    designation: raw.designation || raw.name,
    orbitalData: {
      orbitDeterminationDate: orbital.orbit_determination_date || null,
      firstObservationDate: orbital.first_observation_date || null,
      lastObservationDate: orbital.last_observation_date || null,
      orbitalPeriodDays: orbital.orbital_period || null,
      eccentricity: orbital.eccentricity || null,
      inclinationDeg: orbital.inclination || null,
      perihelionDistanceAu: orbital.perihelion_distance || null,
      aphelionDistanceAu: orbital.aphelion_distance || null,
      minimumOrbitIntersectionAu: orbital.minimum_orbit_intersection || null,
    },
    closeApproachHistory: (raw.close_approach_data || [])
      .slice(0, 8)
      .map((item) => ({
        date: item.close_approach_date,
        velocityKmh: Number(item.relative_velocity?.kilometers_per_hour || 0),
        missDistanceKm: Number(item.miss_distance?.kilometers || 0),
        missDistanceLunar: Number(item.miss_distance?.lunar || 0),
        orbitingBody: item.orbiting_body || "Earth",
      })),
  };

  detailCache.set(id, { data, timestamp: Date.now() });
  return { data, cached: false };
}
