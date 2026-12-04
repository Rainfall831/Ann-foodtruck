"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/** Live clock for open/closed UI — updates about once a minute. */
export function useNow(): number {
  const [now, setNow] = useState(0);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 60_000);
    window.addEventListener("focus", tick);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("focus", tick);
    };
  }, []);

  return now;
}

function subscribe() {
  return () => {};
}

/** True after client hydration — SSR-safe without setState-in-effect. */
export function useHasMounted(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
