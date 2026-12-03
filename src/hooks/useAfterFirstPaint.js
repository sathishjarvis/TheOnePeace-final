import { useEffect, useState } from "react";

export default function useAfterFirstPaint() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let firstFrame;
    let secondFrame;
    let idleHandle;
    let fallbackTimer;

    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      } else {
        fallbackTimer = window.setTimeout(() => setReady(true), 250);
      }
    };

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(schedule);
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      if (idleHandle !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
    };
  }, []);

  return ready;
}
