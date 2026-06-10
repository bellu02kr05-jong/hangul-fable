"use client";

import { motion } from "framer-motion";
import { speak, speakSlow } from "@/lib/tts";
import { playTap } from "@/lib/sounds";

// 단어를 소리로 다시 들려주는 버튼. 길게/천천히 듣기 포함.
export function AudioButton({
  text,
  label = "다시 듣기",
  big = false,
}: {
  text: string;
  label?: string;
  big?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={() => {
          playTap();
          speak(text);
        }}
        className={
          "btn-3d grid place-items-center rounded-full bg-sky text-white shadow-pop " +
          (big ? "h-20 w-20 text-4xl" : "h-14 w-14 text-2xl")
        }
        aria-label={label}
      >
        🔊
      </motion.button>
      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={() => {
          playTap();
          speakSlow(text);
        }}
        className="btn-3d grid h-12 w-12 place-items-center rounded-full card-paper text-xl shadow-pop"
        aria-label="천천히 듣기"
        title="천천히 듣기"
      >
        🐢
      </motion.button>
    </div>
  );
}
