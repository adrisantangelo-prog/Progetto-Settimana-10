const STORAGE_KEY = "favoriteCities";

const DEFAULT_CITIES = [
  { name: "Milano", country: "IT", lat: 45.4642, lon: 9.19 },
  { name: "Roma", country: "IT", lat: 41.8933, lon: 12.4829 },
  { name: "Londra", country: "GB", lat: 51.5073, lon: -0.1276 },
  { name: "New York", country: "US", lat: 40.7128, lon: -74.006 },
  { name: "Tokyo", country: "JP", lat: 35.6828, lon: 139.759 },
];

export function loadFavorites() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_CITIES;
  } catch {
    return DEFAULT_CITIES;
  }
}

export function saveFavorites(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

// Due città sono la stessa se hanno (quasi) le stesse coordinate
export const sameCity = (a, b) =>
  Math.abs(a.lat - b.lat) < 0.01 && Math.abs(a.lon - b.lon) < 0.01;