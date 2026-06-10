"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

const PIECES = ["⭐", "🎉", "✨", "🌟", "💫", "🎊"];
const COLORS = ["#ffd97d", "#ffb4a2", "#a8e6a3", "#8ecae6", "#c8a2e0", "#f4b740"];

// 정답/세션완료 시 종이가루 폭발. trigger 키가 바뀌면 다시 터짐.
export function Confetti({ count = 26, trigger }: { count?: number; trigger: number }) {
  const seeds = useMemo(() => {
    // trigger 를 시드로 사용해 매번 다른 분포
    return Array.from({ length: count }, (_, i) => {
      const s = (trigger * 9301 + i * 49297) % 233280;
      const r = (n: number) => ((s * (n + 3)) % 1000) / 1000;
      return {
        x: (r(1) - 0.5) * 320,
        delay: r(2) * 0.25,
        rot: (r(3) - 0.5) * 540,
        dur: 0.9 + r(4) * 0.7,
        emoji: PIECES[Math.floor(r(5) * PIECES.length)],
        color: COLORS[Math.floor(r(6) * COLORS.length)],
        useEmoji: r(7) > 0.45,
      };
    });
  }, [count, trigger]);

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-start justify-center overflow-hidden">
      {seeds.map((p, i) => (
        <motion.div
          key={`${trigger}-${i}`}
          initial={{ y: -40, x: p.x, opacity: 1, rotate: 0 }}
          animate={{ y: 560, rotate: p.rot, opacity: [1, 1, 0] }}
          transition={{ duration: p.dur, delay: p.delay, ease: "easeIn" }}
          className="absolute top-0 text-2xl"
          style={p.useEmoji ? undefined : { color: p.color }}
        >
          {p.useEmoji ? (
            p.emoji
          ) : (
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{ background: p.color }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
