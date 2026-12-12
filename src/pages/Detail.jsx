import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { Container, Spinner, Alert, Button } from "react-bootstrap";
import { getCurrent, getForecast } from "../api/weather";
import { getCityImage } from "../api/cityImage";
import { groupByDay, themeClass } from "../utils/forecast";
import { loadFavorites, saveFavorites, sameCity } from "../utils/favorites";
import { addToHistory } from "../utils/history";
import CurrentWeather from "../components/CurrentWeather";
import HourlyForecast from "../components/HourlyForecast";
import DailyForecast from "../components/DailyForecast";

export default function Detail() {
  const { lat, lon } = useParams();
  const [params] = useSearchParams();
  const cityName = params.get("name");

  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");
  const [photo, setPhoto] = useState(null);
  const [isFav, setIsFav] = useState(false);

  // Meteo attuale + previsioni + cronologia
  useEffect(() => {
    setCurrent(null);
    setForecast(null);
    setError("");
    setIsFav(loadFavorites().some((f) => sameCity(f, { lat: +lat, lon: +lon })));

    Promise.all([getCurrent(lat, lon), getForecast(lat, lon)])
      .then(([cur, fc]) => {
        setCurrent(cur);
        setForecast(fc);
        addToHistory({
          name: cityName || cur.name,
          country: cur.sys.country,
          lat: +lat,
          lon: +lon,
        });
      })
      .catch((err) => setError(err.message));
  }, [lat, lon, cityName]);

  // Foto della città
  useEffect(() => {
    if (!current) return;
    setPhoto(null);
    getCityImage(cityName || current.name).then(setPhoto);
  }, [current, cityName]);

  const toggleFav = () => {
    const city = {
      name: cityName || current.name,
      country: current.sys.country,
      lat: +lat,
      lon: +lon,
    };
    const list = loadFavorites();
    const updated = isFav ? list.filter((f) => !sameCity(f, city)) : [...list, city];
    saveFavorites(updated);
    setIsFav(!isFav);
  };

  if (error)
    return (
      <Container className="py-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );

  if (!current || !forecast)
    return (
      <Container className="py-5 text-center">
        <Spinner />
      </Container>
    );

  return (
    <div
      className={`weather-bg ${photo ? "city-photo" : themeClass(current.weather[0])}`}
      style={
        photo
          ? {
              backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55)), url(${photo.url})`,
            }
          : undefined
      }
    >
      <Container className="py-4" style={{ maxWidth: 800 }}>
        <div className="d-flex justify-content-between mb-3">
          <Link to="/" className="btn btn-light btn-sm">
            ← Home
          </Link>
          <Button size="sm" variant={isFav ? "warning" : "light"} onClick={toggleFav}>
            {isFav ? "★ Nei preferiti" : "☆ Aggiungi ai preferiti"}
          </Button>
        </div>

        <CurrentWeather data={current} name={cityName} />
        <HourlyForecast list={forecast.list} />
        <DailyForecast days={groupByDay(forecast.list)} />

        {photo?.source === "unsplash" && (
          <p className="photo-credit">
            Foto di{" "}
            <a
              href={`${photo.authorLink}?utm_source=epimeteo&utm_medium=referral`}
              target="_blank"
              rel="noreferrer"
            >
              {photo.author}
            </a>{" "}
            su{" "}
            <a
              href="https://unsplash.com/?utm_source=epimeteo&utm_medium=referral"
              target="_blank"
              rel="noreferrer"
            >
              Unsplash
            </a>
          </p>
        )}
      </Container>
    </div>
  );
}