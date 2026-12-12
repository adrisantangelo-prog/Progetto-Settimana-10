const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
// "v2": nome nuovo, così le vecchie foto a bassa risoluzione in cache vengono ignorate
const CACHE_KEY = "cityPhotos_v2";

// Larghezza ideale: larghezza dello schermo x densità (Retina = 2), massimo 2560px
function idealWidth() {
  const w = window.screen.width * (window.devicePixelRatio || 1);
  return Math.min(Math.round(w), 2560);
}

// ---------- CACHE ----------
function readCache() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
  } catch {
    return {};
  }
}

function writeCache(name, photo) {
  const cache = readCache();
  cache[name.toLowerCase()] = photo;
  localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
}

// ---------- UNSPLASH ----------
async function fromUnsplash(name) {
  if (!UNSPLASH_KEY) return null;

  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
    name + " city"
  )}&orientation=landscape&per_page=1&content_filter=high`;

  const res = await fetch(url, {
    headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
  });
  if (!res.ok) return null;

  const data = await res.json();

  // Pochi risultati = città poco conosciuta, foto probabilmente sbagliata → usa Wikipedia
  if (data.total < 10) return null;

  const p = data.results[0];
  return {
    // raw + parametri: foto della larghezza giusta per lo schermo, qualità 80
    url: `${p.urls.raw}&w=${idealWidth()}&q=80&fm=jpg&fit=max`,
    author: p.user.name,
    authorLink: p.user.links.html,
    source: "unsplash",
  };
}

// ---------- WIKIPEDIA (riserva) ----------
async function fromWiki(lang, name) {
  const res = await fetch(
    `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name)}`
  );
  if (!res.ok) return null;

  const data = await res.json();
  if (data.type === "disambiguation") return null;

  let img = data.originalimage?.source;

  // Se c'è solo la miniatura, chiedila più grande (es. /320px- → /1920px-)
  if (!img && data.thumbnail?.source) {
    img = data.thumbnail.source.replace(/\/\d+px-/, `/${Math.min(idealWidth(), 1920)}px-`);
  }

  if (!img || img.endsWith(".svg")) return null;
  return { url: img, source: "wikipedia" };
}

// ---------- FUNZIONE PRINCIPALE ----------
export async function getCityImage(name) {
  const cached = readCache()[name.toLowerCase()];
  if (cached) return cached;

  try {
    const photo =
      (await fromUnsplash(name)) ||
      (await fromWiki("it", name)) ||
      (await fromWiki("en", name));
    if (photo) writeCache(name, photo);
    return photo;
  } catch {
    return null;
  }
}