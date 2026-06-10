"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { Word, REPRESENTATIVE } from "@/data/words";
import { speak } from "@/lib/tts";
import { playCorrect, playWrong, playTap } from "@/lib/sounds";
import { AudioButton } from "@/components/AudioButton";

// 7종성 대표음 + 입모양 힌트
const SOUND_LABEL: Record<string, { letter: string; say: string }> = {
  ㄱ: { letter: "ㄱ", say: "윽" },
  ㄴ: { letter: "ㄴ", say: "은" },
  ㄷ: { letter: "ㄷ", say: "읃" },
  ㄹ: { letter: "ㄹ", say: "을" },
  ㅁ: { letter: "ㅁ", say: "음" },
  ㅂ: { letter: "ㅂ", say: "읍" },
  ㅇ: { letter: "ㅇ", say: "응" },
};

const ALL = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅇ"];

function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 모드 ③: 받침 소리 맞히기 (대표음 7종성 훈련).
export function SoundSort({
  word,
  seed,
  onAnswered,
}: {
  word: Word;
  seed: number;
  onAnswered: (correct: boolean) => void;
}) {
  const answer = REPRESENTATIVE[word.batchim];
  const safeAnswer = answer === "none" ? "ㅇ" : answer;

  const choices = useMemo(() => {
    const set = new Set<string>([safeAnswer]);
    for (const j of shuffle(ALL, seed)) {
      if (set.size >= 4) break;
      set.add(j);
    }
    return shuffle([...set], seed + 3);
  }, [safeAnswer, seed]);

  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => speak(word.word), 400);
    return () => clearTimeout(t);
  }, [word.word]);

  function choose(j: string) {
    if (picked) return;
    playTap();
    setPicked(j);
    const correct = j === safeAnswer;
    if (correct) playCorrect();
    else playWrong();
    setTimeout(() => onAnswered(correct), 400);
  }

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-between gap-4 px-5 pb-4">
      <div className="flex flex-col items-center gap-3 pt-2">
        <div className="text-sm font-bold text-ink/60">받침에서 무슨 소리가 나요?</div>
        <div className="text-6xl">{word.emoji}</div>
        <div className="glyph rounded-chunk card-paper px-8 py-3 text-6xl font-bold shadow-card">
          {word.word}
        </div>
        <AudioButton text={word.word} />
      </div>

      <div className="grid w-full grid-cols-2 gap-3">
        {choices.map((j) => {
          const isAnswer = j === safeAnswer;
          const isPicked = picked === j;
          const show = picked !== null;
          const lbl = SOUND_LABEL[j];
          return (
            <motion.button
              key={j}
              whileTap={{ scale: 0.94 }}
              onClick={() => choose(j)}
              disabled={show}
              className={clsx(
                "btn-3d grid h-24 place-items-center gap-0 rounded-chunk border-4 shadow-pop",
                !show && "card-paper border-transparent",
                show && isAnswer && "border-mint bg-mint/40",
                show && isPicked && !isAnswer && "border-peach bg-peach/40",
                show && !isAnswer && !isPicked && "card-paper border-transparent opacity-50",
              )}
            >
              <span className="glyph text-4xl font-bold">{lbl.letter}</span>
              <span className="text-lg font-bold text-ink/60">{lbl.say}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
