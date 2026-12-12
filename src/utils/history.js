import { sameCity } from "./favorites";

const STORAGE_KEY = "searchHistory";
const MAX = 10;

export function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function save(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

// Aggiunge la città in cima (se c'era già, la sposta in cima)
export function addToHistory(city) {
  const others = loadHistory().filter((c) => !sameCity(c, city));
  const updated = [{ ...city, date: Date.now() }, ...others].slice(0, MAX);
  save(updated);
  return updated;
}

export function removeFromHistory(city) {
  const updated = loadHistory().filter((c) => !sameCity(c, city));
  save(updated);
  return updated;
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
  return [];
}

// "5 min fa", "2 h fa", "ieri"...
export function timeAgo(ts) {
  const min = Math.floor((Date.now() - ts) / 60000);
  if (min < 1) return "adesso";
  if (min < 60) return `${min} min fa`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} h fa`;
  const d = Math.floor(h / 24);
  return d === 1 ? "ieri" : `${d} giorni fa`;
}