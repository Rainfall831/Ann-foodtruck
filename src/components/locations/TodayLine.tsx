"use client";

import { useEffect, useState } from "react";

export function TodayLine() {
  const [text, setText] = useState("");

  useEffect(() => {
    const day = new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      timeZone: "America/New_York",
    }).format(new Date());

    if (day === "Sun") {
      setText("Today · Closed");
    } else if (day === "Sat") {
      setText("Today · Nostrand Ave & Herkimer St · 8:00 AM–6:00 PM");
    } else {
      setText("Today · Kings County Hospital · 8:00 AM–6:00 PM");
    }
  }, []);

  return (
    <p id="today" aria-live="polite">
      {text}
    </p>
  );
}
