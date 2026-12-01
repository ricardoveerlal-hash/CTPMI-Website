"use client";

import { useEffect, useState } from "react";

// Christmas theme: on from 30 November to 31 December (South African time), then off by itself.
function isChristmasSeason(now: Date = new Date()): boolean {
  const sast = new Date(now.getTime() + 2 * 60 * 60 * 1000);
  const month = sast.getUTCMonth() + 1;
  return month === 12 || (month === 11 && sast.getUTCDate() >= 30);
}

const BULBS = ["#ff4d4d", "#ffd24d", "#4dff88", "#4db8ff"];

type Flake = { left: number; size: number; opacity: number; duration: number; delay: number };

export default function Christmas() {
  const [decor, setDecor] = useState<{ bulbs: number; flakes: Flake[] } | null>(null);

  useEffect(() => {
    if (!isChristmasSeason()) return;
    document.documentElement.classList.add("xmas");
    const width = window.innerWidth;
    setDecor({
      bulbs: Math.max(12, Math.floor(width / 38)),
      flakes: Array.from({ length: width < 700 ? 20 : 40 }, () => ({
        left: Math.random() * 100,
        size: 8 + Math.random() * 10,
        opacity: 0.3 + Math.random() * 0.45,
        duration: 10 + Math.random() * 12,
        delay: -Math.random() * 20,
      })),
    });
    return () => document.documentElement.classList.remove("xmas");
  }, []);

  if (!decor) return null;

  return (
    <div className="xmas-decor" aria-hidden="true">
      <div className="xmas-lights">
        {Array.from({ length: decor.bulbs }, (_, i) => (
          <span
            key={i}
            style={{ background: BULBS[i % 4], color: BULBS[i % 4], animationDelay: `${(i % 4) * 0.35}s` }}
          />
        ))}
      </div>
      {decor.flakes.map((f, i) => (
        <span
          key={i}
          className="xmas-flake"
          style={{
            left: `${f.left}%`,
            fontSize: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          ❄
        </span>
      ))}
      <span className="xmas-verse">
        ⭐🎄 “Today in the town of David a Savior has been born to you; he is the Messiah, the Lord.” — Luke 2:11 ✨👑🕊️🎁
      </span>
    </div>
  );
}
