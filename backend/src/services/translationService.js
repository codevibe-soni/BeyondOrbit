const translationCache = new Map();

export async function translateApodToHindi({ title, explanation, date }) {
  const cacheKey = `${date || "latest"}:hi`;
  if (translationCache.has(cacheKey)) {
    return { data: translationCache.get(cacheKey), cached: true };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error(
      "Translation service is not configured. Set GEMINI_API_KEY in backend/.env to enable Hindi translation."
    );
    err.statusCode = 503;
    throw err;
  }

  const prompt = [
    "Translate the following NASA Astronomy Picture of the Day title and explanation into natural, accurate Hindi.",
    "Preserve scientific proper nouns (such as spacecraft, telescopes, comets, constellations, and person names) accurately.",
    "Return ONLY valid JSON with keys \"title\" and \"explanation\".",
    "",
    `Title: ${title}`,
    `Explanation: ${explanation}`,
  ].join("\n");

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
      },
    }),
  });

  if (!response.ok) {
    const err = new Error(
      `Translation provider responded with status ${response.status}.`
    );
    err.statusCode = 502;
    throw err;
  }

  const result = await response.json();
  const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!rawText) {
    const err = new Error("Empty response received from translation provider.");
    err.statusCode = 502;
    throw err;
  }

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    const err = new Error("Invalid JSON returned by translation provider.");
    err.statusCode = 502;
    throw err;
  }

  if (!parsed?.title || !parsed?.explanation) {
    const err = new Error("Translation response missing title or explanation.");
    err.statusCode = 502;
    throw err;
  }

  const translated = {
    title: String(parsed.title).trim(),
    explanation: String(parsed.explanation).trim(),
  };

  translationCache.set(cacheKey, translated);
  return { data: translated, cached: false };
}
