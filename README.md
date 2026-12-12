# 🌤️ EpiMeteo

App meteo realizzata in **React** come progetto settimanale del corso **Epicode – AI Full-Stack Developer** (Settimana 10).

Cerca una città qualsiasi nel mondo e mostra il meteo attuale, le previsioni delle prossime 24 ore e dei prossimi giorni, con una foto della città come sfondo.

---

## 📸 Screenshot

### Home e cronologia delle ricerche
![Home](./screenshots/home.png)

### Ricerca di una città
![Ricerca](./screenshots/ricerca.png)

### Le mie città (con i temi animati in base al meteo)
![Preferiti](./screenshots/preferiti.png)

### Pagina di dettaglio
![Dettaglio](./screenshots/dettaglio.png)

---

## ✨ Funzionalità

- 🔍 **Ricerca città** tramite le API di geocoding di OpenWeatherMap (anche città con lo stesso nome in paesi diversi)
- ⭐ **Città preferite**: card con temperatura, min/max, umidità, vento e ora locale, salvate nel `localStorage`
- 🕘 **Cronologia delle ricerche**: le ultime 10 città aperte, con il tempo trascorso ("5 min fa", "ieri"...)
- 📄 **Pagina di dettaglio** per ogni città:
  - meteo attuale (temperatura percepita, umidità, vento, alba e tramonto)
  - previsioni delle prossime 24 ore (ogni 3 ore)
  - previsioni dei giorni successivi (minima e massima)
- 🖼️ **Foto della città** come sfondo, da Unsplash (o da Wikipedia se la città è poco conosciuta), salvata in cache
- 🎨 **Temi animati in base al meteo**: sole, notte stellata, nuvole, pioggia, temporale con lampi, neve, nebbia

---

## 🛠️ Tecnologie

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) per la navigazione tra le pagine
- [React Bootstrap](https://react-bootstrap.github.io/) / Bootstrap 5
- [react-icons](https://react-icons.github.io/react-icons/) (set *Weather Icons*)
- API:
  - [OpenWeatherMap](https://openweathermap.org/api): geocoding, meteo attuale, previsioni a 5 giorni
  - [Unsplash](https://unsplash.com/developers): foto delle città
  - [Wikipedia REST API](https://en.wikipedia.org/api/rest_v1/): foto di riserva

---

## 🚀 Come avviarlo

### 1. Clona il repository

```bash
git clone https://github.com/<tuo-utente>/Progetto-Settimana-10.git
cd Progetto-Settimana-10
```

### 2. Installa le dipendenze

```bash
npm install
```

### 3. Crea il file `.env`

Nella cartella principale del progetto crea un file `.env` con le tue chiavi:

```env
VITE_OWM_KEY=la_tua_chiave_openweathermap
VITE_UNSPLASH_KEY=la_tua_chiave_unsplash
```

- La chiave di **OpenWeatherMap** è obbligatoria (si ottiene gratis registrandosi sul sito).
- La chiave di **Unsplash** è facoltativa: se manca, le foto vengono prese da Wikipedia.

> ⚠️ Il file `.env` è nel `.gitignore` e **non va mai caricato su GitHub**.

### 4. Avvia l'app

```bash
npm run dev
```

L'app sarà disponibile su `http://localhost:5173`.

---

## 📁 Struttura del progetto

```
src/
├── api/
│   ├── weather.js          # chiamate a OpenWeatherMap
│   └── cityImage.js        # foto della città (Unsplash → Wikipedia) con cache
├── components/
│   ├── MyNavbar.jsx
│   ├── SearchForm.jsx      # barra di ricerca riutilizzabile
│   ├── SearchHistory.jsx   # cronologia delle ricerche
│   ├── FavoriteCard.jsx    # card di una città preferita
│   ├── AddCityModal.jsx    # modale per aggiungere un preferito
│   ├── CurrentWeather.jsx  # meteo attuale
│   ├── HourlyForecast.jsx  # prossime 24 ore
│   ├── DailyForecast.jsx   # prossimi giorni
│   └── WeatherIcon.jsx     # icona meteo colorata
├── pages/
│   ├── Home.jsx            # ricerca, cronologia e preferiti
│   ├── Detail.jsx          # dettaglio di una città
│   └── NotFound.jsx        # pagina 404
├── utils/
│   ├── favorites.js        # preferiti nel localStorage
│   ├── history.js          # cronologia nel localStorage
│   └── forecast.js         # raggruppa le previsioni per giorno, tema grafico, ora locale
├── App.jsx                 # rotte
├── main.jsx
└── index.css               # stili, temi meteo e animazioni
```

### Rotte

| Percorso | Pagina |
|---|---|
| `/` | Home |
| `/dettaglio/:lat/:lon?name=Città` | Dettaglio della città |
| `*` | Pagina non trovata |

---

## 🔎 Come funziona: due parti del codice

### 1. `getCityImage`: foto della città con cache e fonti di riserva

File: `src/api/cityImage.js`

```javascript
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
```

1. **Cache.** Per prima cosa cerca la foto nel `localStorage`, usando il nome della città in minuscolo come chiave (`"Rome"` e `"rome"` sono la stessa città). Se c'è, la restituisce subito senza chiamate di rete: per questo la seconda volta che apri una città la foto compare all'istante.
2. **Tre fonti in ordine.** L'operatore `||` si ferma al primo valore "vero". Prova Unsplash: se restituisce `null` (chiave mancante, errore o meno di 10 risultati, cioè una città poco conosciuta), prova Wikipedia in italiano e poi in inglese. Ogni `await` aspetta la risposta, quindi le chiamate partono una alla volta e solo se servono.
3. **Salvataggio.** Se una fonte trova la foto, `writeCache` la salva per le visite successive.
4. **Sicurezza.** Se la rete non risponde, il `catch` restituisce `null`. La pagina di dettaglio mostra allora il tema animato al posto della foto, quindi l'app non si blocca mai per colpa di un'immagine.

### 2. `groupByDay`: dalle previsioni ogni 3 ore ai giorni

File: `src/utils/forecast.js`

OpenWeatherMap restituisce **40 previsioni**, una ogni 3 ore per 5 giorni. Per la lista "Prossimi giorni" serve invece una riga per giorno.

```javascript
export function groupByDay(list) {
  const days = {};

  list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];
    if (!days[date]) days[date] = [];
    days[date].push(item);
  });

  return Object.entries(days).map(([date, items]) => {
    const temps = items.map((i) => i.main.temp);
    const midday = items.find((i) => i.dt_txt.includes("12:00:00")) || items[0];
    return {
      date,
      min: Math.round(Math.min(...temps)),
      max: Math.round(Math.max(...temps)),
      icon: midday.weather[0].icon,
      description: midday.weather[0].description,
    };
  });
}
```

**Fase 1: raggruppare.** Da `dt_txt` (es. `"2026-12-13 15:00:00"`), `.split(" ")[0]` ricava la data `"2026-12-13"`. Ogni previsione finisce nell'array del suo giorno, che viene creato vuoto la prima volta che serve:

```javascript
{
  "2026-12-12": [ /* 15:00, 18:00, 21:00 */ ],
  "2026-12-13": [ /* 8 previsioni, dalle 00:00 alle 21:00 */ ],
  ...
}
```

**Fase 2: riassumere.** `Object.entries()` trasforma l'oggetto in coppie `[data, previsioni]` su cui si può usare `.map()`. Per ogni giorno:

- **minima e massima**: `Math.min(...temps)` e `Math.max(...temps)`. Lo *spread* (`...`) passa i numeri dell'array uno per uno, perché `Math.min` non accetta direttamente un array;
- **icona e descrizione**: quelle di mezzogiorno, che rappresentano meglio la giornata. Se mezzogiorno è già passato (ad esempio per oggi), si usa la prima previsione disponibile grazie a `|| items[0]`.

**Risultato**, usato direttamente da `DailyForecast`:

```javascript
[
  { date: "2026-12-13", min: 5, max: 14, icon: "01d", description: "cielo sereno" },
  { date: "2026-12-14", min: 0, max: 14, icon: "03d", description: "nubi sparse" },
  ...
]
```

---

## 👤 Autore

Progetto realizzato durante il corso **Epicode – AI Full-Stack Developer**.

Le foto delle città provengono da [Unsplash](https://unsplash.com) (con il nome dell'autore indicato nella pagina) e da [Wikipedia](https://www.wikipedia.org). I dati meteo sono di [OpenWeatherMap](https://openweathermap.org).