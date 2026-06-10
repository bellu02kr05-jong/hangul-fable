"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { Word } from "@/data/words";
import { buildChoices } from "@/lib/distractor";
import { speak } from "@/lib/tts";
import { playCorrect, playWrong, playTap } from "@/lib/sounds";
import { AudioButton } from "@/components/AudioButton";

// 모드 ①: 듣고 맞는 글자 고르기.
export function ListenPick({
  word,
  seed,
  onAnswered,
}: {
  word: Word;
  seed: number;
  onAnswered: (correct: boolean) => void;
}) {
  const choices = useMemo(() => buildChoices(word, seed), [word, seed]);
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => speak(word.word), 400);
    return () => clearTimeout(t);
  }, [word.word]);

  function choose(c: string) {
    if (picked) return;
    playTap();
    setPicked(c);
    const correct = c === word.word;
    if (correct) playCorrect();
    else playWrong();
    setTimeout(() => onAnswered(correct), 350);
  }

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-between gap-4 px-5 pb-4">
      <div className="flex flex-col items-center gap-3 pt-2">
        <div className="text-sm font-bold text-ink/60">잘 듣고 골라요</div>
        <motion.div
          initial={{ scale: 0.7, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          className="grid h-32 w-32 place-items-center rounded-chunk card-paper text-7xl shadow-card"
        >
          {word.emoji}
        </motion.div>
        <AudioButton text={word.word} big />
      </div>

      <div className="grid w-full grid-cols-2 gap-3">
        {choices.map((c) => {
          const isAnswer = c === word.word;
          const isPicked = picked === c;
          const show = picked !== null;
          return (
            <motion.button
              key={c}
              whileTap={{ scale: 0.94 }}
              onClick={() => choose(c)}
              disabled={show}
              className={clsx(
                "btn-3d glyph grid h-24 place-items-center rounded-chunk border-4 text-5xl font-bold shadow-pop transition-colors",
                !show && "card-paper border-transparent",
                show && isAnswer && "border-mint bg-mint/40",
                show && isPicked && !isAnswer && "border-peach bg-peach/40",
                show && !isAnswer && !isPicked && "card-paper border-transparent opacity-50",
              )}
            >
              {c}
              {show && isAnswer && <span className="ml-1 text-3xl">✅</span>}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
