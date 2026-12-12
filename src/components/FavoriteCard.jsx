import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import { getCurrent } from "../api/weather";
import WeatherIcon from "./WeatherIcon";
import { themeClass, localTime } from "../utils/forecast";

export default function FavoriteCard({ city, onRemove }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getCurrent(city.lat, city.lon)
      .then(setData)
      .catch(() => setError(true));
  }, [city.lat, city.lon]);

  const openDetail = () =>
    navigate(
      `/dettaglio/${city.lat}/${city.lon}?name=${encodeURIComponent(city.name)}`,
    );

  const handleRemove = (e) => {
    e.stopPropagation();
    onRemove(city);
  };

  return (
    <div
      className={`fav-card ${data ? themeClass(data.weather[0]) : "theme-mist"}`}
      onClick={openDetail}
      role="button"
    >
      {/* INTESTAZIONE */}
      <div>
        <h5 className="mb-0 fw-semibold">{city.name}</h5>
        <small className="opacity-75">
          {city.country}
          {data && ` · 🕐 ${localTime(data.timezone)}`}
        </small>
      </div>

      {error ? (
        <p className="mt-3">Dati non disponibili</p>
      ) : !data ? (
        <Spinner size="sm" className="mt-3" />
      ) : (
        <>
          {/* TEMPERATURA + ICONA */}
          <div className="d-flex justify-content-between align-items-center">
            <p className="fav-temp">{Math.round(data.main.temp)}°</p>
            <WeatherIcon code={data.weather[0].icon} size={80} />
          </div>

          <p className="text-capitalize mb-2">{data.weather[0].description}</p>

          {/* PILLOLE */}
          <div className="d-flex flex-wrap gap-2">
            <span className="chip">
              ↑ {Math.round(data.main.temp_max)}° ↓{" "}
              {Math.round(data.main.temp_min)}°
            </span>
            <span className="chip">💧 {data.main.humidity}%</span>
            <span className="chip">
              💨 {Math.round(data.wind.speed * 3.6)} km/h
            </span>
          </div>
        </>
      )}

      <button className="fav-remove" onClick={handleRemove} title="Rimuovi">
        ✕
      </button>
    </div>
  );
}
