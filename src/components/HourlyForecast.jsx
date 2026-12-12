import { Card } from "react-bootstrap";
import WeatherIcon from "./WeatherIcon";

export default function HourlyForecast({ list }) {
  const next = list.slice(0, 8); // 8 x 3 ore = 24 ore

  return (
    <Card className="glass p-3 mb-4">
      <h5>Prossime 24 ore</h5>
      <div className="d-flex gap-3 overflow-auto">
        {next.map((h) => (
          <div key={h.dt} className="text-center flex-shrink-0" style={{ minWidth: 70 }}>
            <small>{new Date(h.dt * 1000).getHours()}:00</small>
            <WeatherIcon code={h.weather[0].icon} size={46} className="d-block mx-auto" />
            <strong>{Math.round(h.main.temp)}°</strong>
          </div>
        ))}
      </div>
    </Card>
  );
}