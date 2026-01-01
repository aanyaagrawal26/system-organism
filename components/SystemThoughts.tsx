"use client";
import { useEffect, useState } from "react";
import { systemEvents } from "../engine/systemEvents";


export default function SystemThoughts() {
  const [thoughts, setThoughts] = useState<string[]>([]);

  useEffect(() => {
  const interval = setInterval(() => {
    if (systemEvents.length > 0) {
      const event = systemEvents.shift();
      setThoughts((prev) => [
        `[${new Date().toLocaleTimeString()}] ${event}`,
        ...prev.slice(0, 8),
      ]);
    }
  }, 1200);

  return () => clearInterval(interval);
}, []);

  return (
    <div className="h-full p-6 text-sm text-gray-300">
      <h2 className="mb-4 text-xs tracking-widest text-gray-400">
        SYSTEM THOUGHTS
      </h2>

      <div className="space-y-2">
        {thoughts.map((t, i) => (
          <div key={i} className="opacity-80">
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}
