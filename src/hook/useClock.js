import { useEffect, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");
const now = () => {
  const date = new Date();
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())} hs.`;
};

export function useClock(paused = false) {
  const [time, setTime] = useState(now);

  useEffect(() => {
    if (paused) return;
    const tick = () => setTime(now());
    const resume = setTimeout(tick, 0); // al reanudar se actualiza enseguida
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(resume);
      clearInterval(interval);
    };
  }, [paused]);

  return time;
}
