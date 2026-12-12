import { Card, Row, Col } from "react-bootstrap";
import WeatherIcon from "./WeatherIcon";

export default function CurrentWeather({ data, name }) {
  const time = (ts) =>
    new Date(ts * 1000).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });

  return (
    <Card className="glass text-center p-4 mb-4">
      <h2 className="mb-0">{name || data.name}</h2>
      <WeatherIcon code={data.weather[0].icon} size={130} className="mx-auto d-block" />
      <p className="display-3 fw-bold mb-0">{Math.round(data.main.temp)}°C</p>
      <p className="text-capitalize fs-5">{data.weather[0].description}</p>

      <Row className="mt-3 g-2">
        <Col xs={6} md={3}>
          🌡️ Percepita<br />
          <strong>{Math.round(data.main.feels_like)}°</strong>
        </Col>
        <Col xs={6} md={3}>
          💧 Umidità<br />
          <strong>{data.main.humidity}%</strong>
        </Col>
        <Col xs={6} md={3}>
          💨 Vento<br />
          <strong>{Math.round(data.wind.speed * 3.6)} km/h</strong>
        </Col>
        <Col xs={6} md={3}>
          🌅 Alba / 🌇 Tramonto<br />
          <strong>
            {time(data.sys.sunrise)} / {time(data.sys.sunset)}
          </strong>
        </Col>
      </Row>
    </Card>
  );
}