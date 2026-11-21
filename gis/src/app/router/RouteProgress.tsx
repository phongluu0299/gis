import { useEffect, useRef } from "react";
import type { RouterProviderProps } from "react-router-dom";
import "./route-progress.css";

export default function RouteProgress({ router }: Pick<RouterProviderProps, "router">) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let locationKey = router.state.location.key;
    let active = false;
    let progress = 0;
    let startedAt = 0;
    let tick: ReturnType<typeof setInterval> | undefined;
    let complete: ReturnType<typeof setTimeout> | undefined;
    let hide: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      clearTimeout(complete);
      clearTimeout(hide);
      if (active) return;
      active = true;
      startedAt = Date.now();
      progress = 0.12;
      bar.style.opacity = "1";
      bar.style.transform = `scaleX(${progress})`;
      tick = setInterval(() => {
        progress += (0.9 - progress) * 0.12;
        bar.style.transform = `scaleX(${progress})`;
      }, 180);
    };

    const finish = () => {
      if (!active) return;
      clearTimeout(complete);
      // Keep even cached route transitions visible without delaying navigation.
      complete = setTimeout(() => {
        clearInterval(tick);
        active = false;
        bar.style.transform = "scaleX(1)";
        hide = setTimeout(() => {
          bar.style.opacity = "0";
        }, 180);
      }, Math.max(0, 250 - (Date.now() - startedAt)));
    };

    const unsubscribe = router.subscribe((state) => {
      const changed = state.location.key !== locationKey;
      locationKey = state.location.key;
      if (state.navigation.state !== "idle") {
        start();
      } else if (changed || active) {
        if (changed) start();
        finish();
      }
    });

    if (router.state.navigation.state !== "idle") start();

    return () => {
      unsubscribe();
      clearInterval(tick);
      clearTimeout(complete);
      clearTimeout(hide);
    };
  }, [router]);

  return <div ref={barRef} className="route-progress" aria-hidden="true" />;
}
