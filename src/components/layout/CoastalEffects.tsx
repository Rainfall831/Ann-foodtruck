"use client";

import { useEffect } from "react";

export function CoastalEffects() {
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const fitHero = () => {
      document.documentElement.style.setProperty(
        "--nav-height",
        `${header.getBoundingClientRect().height}px`,
      );
    };

    fitHero();
    const observer = new ResizeObserver(fitHero);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const arrival = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("arrived");
            arrival.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 },
    );

    const observe = () => {
      document
        .querySelectorAll(".dishes article, .menu-list .dish, .tables table")
        .forEach((item) => arrival.observe(item));
    };

    observe();

    const mutation = new MutationObserver(observe);
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      arrival.disconnect();
      mutation.disconnect();
    };
  }, []);

  return null;
}
