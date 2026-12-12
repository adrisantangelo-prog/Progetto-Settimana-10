import { Card, ListGroup } from "react-bootstrap";
import WeatherIcon from "./WeatherIcon";

export default function DailyForecast({ days }) {
  return (
    <Card className="glass p-3">
      <h5>Prossimi giorni</h5>
      <ListGroup variant="flush">
        {days.map((d) => (
          <ListGroup.Item key={d.date} className="bg-transparent d-flex align-items-center gap-2">
            <span className="text-capitalize" style={{ width: 110 }}>
              {new Date(d.date).toLocaleDateString("it-IT", { weekday: "long" })}
            </span>
            <WeatherIcon code={d.icon} size={40} />
            <span className="text-capitalize flex-grow-1 small">{d.description}</span>
            <span>
              <strong>{d.max}°</strong> / <span className="opacity-75">{d.min}°</span>
            </span>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Card>
  );
}