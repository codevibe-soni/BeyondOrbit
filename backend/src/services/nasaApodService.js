const APOD_BASE_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";
const MIN_APOD_DATE = "1995-06-16";
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

const apodCache = new Map();

function getTodayDateString() {
  return new Date().toISOString().split("T")[0];
}

function toShortDateCode(dateStr) {
  // Convert YYYY-MM-DD -> YYMMDD for the science.nasa.gov apod-basic endpoint
  const [year, month, day] = dateStr.split("-");
  return `${year.slice(2)}${month}${day}`;
}

function stripHtml(html) {
  if (!html || typeof html !== "string") return "";
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+\n/g, "\n")
    .trim();
}

function toYouTubeEmbed(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/embed/")) return rawUrl;
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function toVimeoEmbed(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "player.vimeo.com" && parsed.pathname.startsWith("/video/")) {
      return rawUrl;
    }
    if (host === "vimeo.com") {
      const match = parsed.pathname.match(/^\/(\d+)/);
      return match ? `https://player.vimeo.com/video/${match[1]}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function extractVideoSources(raw) {
  const html = typeof raw.basic_html === "string" ? raw.basic_html : "";
  const candidates = html.match(/https?:\/\/[^\s"'<>]+/g) || [];
  let videoUrl = null;
  let embedUrl = null;

  for (const candidate of candidates) {
    const cleanUrl = candidate.replace(/&#038;|&amp;/g, "&");
    if (!videoUrl && /\.(mp4|webm|ogg|mov)(\?|$)/i.test(cleanUrl)) {
      videoUrl = cleanUrl;
    }
    if (!embedUrl) {
      embedUrl = toYouTubeEmbed(cleanUrl) || toVimeoEmbed(cleanUrl);
    }
    if (videoUrl && embedUrl) break;
  }

  return { videoUrl, embedUrl };
}

export function validateApodDate(date) {
  if (!date) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return "Invalid date format. Expected YYYY-MM-DD.";
  }
  const today = getTodayDateString();
  if (date < MIN_APOD_DATE) {
    return `Date cannot be earlier than ${MIN_APOD_DATE}.`;
  }
  if (date > today) {
    return "Date cannot be in the future.";
  }
  return null;
}

export async function fetchNasaApod(date) {
  const cacheKey = date || `latest:${getTodayDateString()}`;
  const cachedEntry = apodCache.get(cacheKey);

  if (cachedEntry && Date.now() - cachedEntry.timestamp < CACHE_TTL_MS) {
    return { data: cachedEntry.data, cached: true };
  }

  const endpoint = date
    ? `${APOD_BASE_URL}/${toShortDateCode(date)}`
    : `${APOD_BASE_URL}/`;

  const response = await fetch(endpoint);

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const message =
      errorBody?.message ||
      errorBody?.msg ||
      `NASA APOD API responded with status ${response.status}`;
    const err = new Error(message);
    err.statusCode = response.status === 400 || response.status === 404 ? 404 : 502;
    throw err;
  }

  const payload = await response.json();
  const raw = Array.isArray(payload)
    ? payload[0]
    : Array.isArray(payload?.value)
      ? payload.value[0]
      : payload;

  if (!raw || !raw.title || !raw.media_type || !raw.date) {
    const err = new Error("Invalid response structure received from NASA APOD API.");
    err.statusCode = 502;
    throw err;
  }

  const isVideo = raw.media_type === "video";
  const { videoUrl, embedUrl } = isVideo
    ? extractVideoSources(raw)
    : { videoUrl: null, embedUrl: null };

  const pageUrl = raw.permalink || raw.url || null;
  const mediaUrl = isVideo
    ? videoUrl || embedUrl || raw.url || raw.hdurl
    : raw.hdurl || raw.url;

  if (!mediaUrl) {
    const err = new Error("NASA APOD response did not include a media URL.");
    err.statusCode = 502;
    throw err;
  }

  const normalized = {
    date: raw.date,
    title: raw.title,
    explanation: stripHtml(raw.explanation),
    mediaType: raw.media_type,
    url: mediaUrl,
    pageUrl,
    videoUrl,
    embedUrl,
    hdUrl: raw.hdurl || null,
    copyright: raw.copyright ? stripHtml(raw.copyright) : null,
  };

  apodCache.set(cacheKey, {
    data: normalized,
    timestamp: Date.now(),
  });

  return { data: normalized, cached: false };
}
