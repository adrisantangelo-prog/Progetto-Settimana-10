import {
  WiDaySunny,
  WiNightClear,
  WiDayCloudy,
  WiNightAltCloudy,
  WiCloud,
  WiCloudy,
  WiShowers,
  WiDayRain,
  WiNightAltRain,
  WiThunderstorm,
  WiSnow,
  WiFog,
} from "react-icons/wi";

// Codice icona OpenWeather → [icona, colore]
const ICONS = {
  "01d": [WiDaySunny, "#ffd93d"],       // sereno giorno
  "01n": [WiNightClear, "#f5f3ce"],     // sereno notte
  "02d": [WiDayCloudy, "#ffe08a"],      // poco nuvoloso giorno
  "02n": [WiNightAltCloudy, "#e0e6ff"], // poco nuvoloso notte
  "03": [WiCloud, "#ffffff"],           // nubi sparse
  "04": [WiCloudy, "#e6ecf3"],          // nuvoloso
  "09": [WiShowers, "#a8d8ff"],         // rovesci
  "10d": [WiDayRain, "#a8d8ff"],        // pioggia giorno
  "10n": [WiNightAltRain, "#a8d8ff"],   // pioggia notte
  "11": [WiThunderstorm, "#ffe066"],    // temporale
  "13": [WiSnow, "#ffffff"],            // neve
  "50": [WiFog, "#e6ecf3"],             // nebbia
};

export default function WeatherIcon({ code, size = 64, className = "" }) {
  // prima cerca il codice completo (es. "10d"), poi solo il numero (es. "10")
  const [Icon, color] = ICONS[code] || ICONS[code.slice(0, 2)] || ICONS["03"];
  return <Icon size={size} color={color} className={`weather-icon ${className}`} />;
}