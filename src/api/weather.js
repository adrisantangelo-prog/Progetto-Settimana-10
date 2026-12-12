const KEY = import.meta.env.VITE_OWM_KEY;
const BASE = "https://api.openweathermap.org";

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Errore ${res.status}`);
  return res.json();
}

// Cerca le città con quel nome (restituisce lat/lon)
export const searchCity = (q) =>
  get(`${BASE}/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=5&appid=${KEY}`);

// Meteo attuale
export const getCurrent = (lat, lon) =>
  get(`${BASE}/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=it&appid=${KEY}`);

// Previsioni 5 giorni (una ogni 3 ore)
export const getForecast = (lat, lon) =>
  get(`${BASE}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=it&appid=${KEY}`);


    
