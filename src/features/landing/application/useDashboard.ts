"use client";

import { useEffect, useState } from "react";
import { getGreeting } from "../domain/greetingUtils";

export function useDashboard() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();

      const hr = now.getHours();
      setGreeting(getGreeting(hr));

      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );

      setDate(
        now.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      );
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return { date, time, greeting };
}
