"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export type Mood = "idle" | "happy" | "sad" | "cheer" | "think";

// 기분별 작은 표정 배지
const BADGE: Record<Mood, string> = {
  idle: "",
  happy: "💛",
  sad: "💧",
  cheer: "✨",
  think: "❓",
};

// 여우 마스코트 "호호". mood 에 따라 움직임 + 작은 배지.
export function Mascot({
  mood = "idle",
  message,
  size = 92,
}: {
  mood?: Mood;
  message?: string;
  size?: number;
}) {
  return (
    <div className="flex items-end gap-3">
      <motion.div
        key={mood}
        initial={{ scale: 0.8 }}
        animate={
          mood === "cheer"
            ? { scale: [1, 1.18, 1], rotate: [0, -6, 6, 0] }
            : mood === "sad"
            ? { scale: 1, y: [0, 3, 0] }
            : { scale: 1, y: [0, -6, 0] }
        }
        transition={{
          duration: mood === "cheer" ? 0.6 : 2.2,
          repeat: mood === "cheer" ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{ fontSize: size }}
        className="glyph relative select-none leading-none drop-shadow"
        aria-hidden
      >
        🦊
        {BADGE[mood] && (
          <span
            className="absolute -right-1 -top-1"
            style={{ fontSize: size * 0.32 }}
          >
            {BADGE[mood]}
          </span>
        )}
      </motion.div>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className={clsx(
            "relative mb-3 max-w-[230px] rounded-chunk card-paper px-4 py-3 text-lg font-bold shadow-pop",
          )}
        >
          {message}
          <span className="absolute -left-2 bottom-3 h-4 w-4 rotate-45 border-b-[3px] border-l-[3px] border-[rgba(74,53,38,0.12)] bg-[#fffdf7]" />
        </motion.div>
      )}
    </div>
  );
}
