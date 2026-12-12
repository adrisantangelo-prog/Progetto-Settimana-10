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

// Tema grafico in base al meteo (riceve data.weather[0])
export function themeClass(weather) {
  const night = weather.icon.endsWith("n"); // le icone notturne finiscono con "n"

  switch (weather.main) {
    case "Clear":
      return night ? "theme-night" : "theme-clear";
    case "Clouds":
      return "theme-clouds";
    case "Rain":
    case "Drizzle":
      return "theme-rain";
    case "Thunderstorm":
      return "theme-storm";
    case "Snow":
      return "theme-snow";
    default:
      return "theme-mist";
  }
}

// Ora locale della città (timezone = secondi di differenza da UTC)
export function localTime(timezone) {
  const d = new Date(Date.now() + timezone * 1000);
  return d.toISOString().slice(11, 16); // "HH:MM"
}