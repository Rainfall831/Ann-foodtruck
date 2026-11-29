"use client";

import { useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 60_000);
  const onFocus = () => onStoreChange();
  window.addEventListener("focus", onFocus);
  return () => {
    window.clearInterval(id);
    window.removeEventListener("focus", onFocus);
  };
}

function getClientSnapshot() {
  return Date.now();
}

function getServerSnapshot() {
  return 0;
}

/** Live clock for open/closed UI — updates about once a minute. */
export function useNow(): number {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}

export function useHasMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
