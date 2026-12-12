import { useEffect, useState } from "react";

function getPeriod() {
  const h = new Date().getHours();
  if (h >= 6 && h < 11) return "morning";
  if (h >= 11 && h < 17) return "day";
  if (h >= 17 && h < 20) return "sunset";
  return "night";
}

export default function AnimatedBackground() {
  const [period, setPeriod] = useState(getPeriod);

  // Ricontrolla l'ora ogni minuto: se cambia fascia, cambiano i colori
  useEffect(() => {
    const id = setInterval(() => setPeriod(getPeriod()), 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`animated-bg period-${period}`} aria-hidden="true">
      <span className="blob blob-1" />
      <span className="blob blob-2" />
      <span className="blob blob-3" />
      <span className="blob blob-4" />
    </div>
  );
}