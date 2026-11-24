/**
 * useCountdown
 * Devuelve el tiempo restante hasta una fecha, actualizado cada segundo.
 * { days, hours, minutes, seconds, finished }
 */
import { useEffect, useState } from "react";

function calculate(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
    finished: diff === 0,
  };
}

export function useCountdown(targetISO) {
  const targetMs = new Date(targetISO).getTime();
  const [time, setTime] = useState(() => calculate(targetMs));

  useEffect(() => {
    const id = setInterval(() => setTime(calculate(targetMs)), 1000);
    return () => clearInterval(id); // limpieza al desmontar
  }, [targetMs]);

  return time;
}
