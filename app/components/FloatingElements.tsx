"use client";

import { useEffect, useState } from "react";

interface FloatingItem {
  id: number;
  emoji: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
}

const EMOJIS = ["♥", "❤", "💕", "🌸", "🌹", "💐", "🌺", "💖", "💗", "✨", "🦋", "🌷"];

export default function FloatingElements() {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const generated: FloatingItem[] = [];
    for (let i = 0; i < 25; i++) {
      generated.push({
        id: i,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        left: Math.random() * 100,
        size: 14 + Math.random() * 24,
        duration: 8 + Math.random() * 14,
        delay: Math.random() * 10,
      });
    }
    setItems(generated);
  }, []);

  return (
    <div className="floating-container">
      {items.map((item) => (
        <span
          key={item.id}
          className="floating-element"
          style={{
            left: `${item.left}%`,
            fontSize: `${item.size}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
}
