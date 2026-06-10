"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Word } from "@/data/words";
import {
  batchimSyllableIndex,
  decompose,
  stripBatchim,
  withBatchim,
  jamoName,
} from "@/lib/hangul";
import { speak } from "@/lib/tts";
import { playCorrect, playWrong, playSnap, playTap } from "@/lib/sounds";
import { AudioButton } from "@/components/AudioButton";

const COMMON_JONG = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅇ"];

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

// 모드 ②: 받침 끼우기. 밑글자 + 받침 = 완성 글자 (구조 체득).
export function BatchimBuild({
  word,
  seed,
  onAnswered,
}: {
  word: Word;
  seed: number;
  onAnswered: (correct: boolean) => void;
}) {
  const idx = batchimSyllableIndex(word.word);
  const targetCh = word.word[idx];
  const dec = decompose(targetCh)!;
  const correctJong = dec.jong;
  const base = stripBatchim(targetCh);

  const choices = useMemo(() => {
    const set = new Set<string>([correctJong]);
    for (const j of shuffle(COMMON_JONG, seed)) {
      if (set.size >= 4) break;
      if (j !== correctJong) set.add(j);
    }
    return shuffle([...set], seed + 5);
  }, [correctJong, seed]);

  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => speak(`${base}. 받침을 끼워볼까?`), 400);
    return () => clearTimeout(t);
  }, [base]);

  const solved = picked === correctJong;

  function choose(j: string) {
    if (picked) return;
    playTap();
    setPicked(j);
    const correct = j === correctJong;
    if (correct) {
      playSnap();
      setTimeout(() => {
        playCorrect();
        speak(`${base}, ${jamoName(correctJong)} 받침, ${word.word}!`);
      }, 250);
    } else {
      playWrong();
    }
    setTimeout(() => onAnswered(correct), correct ? 1100 : 450);
  }

  // 표시용: 정답 전엔 target 을 밑글자로, 정답 후엔 완성 글자로
  const shownTarget = solved ? word.word[idx] : base;

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-between gap-4 px-5 pb-4">
      <div className="flex flex-col items-center gap-3 pt-2">
        <div className="text-sm font-bold text-ink/60">받침을 끼워 글자를 완성해요</div>
        <div className="text-6xl">{word.emoji}</div>

        {/* 단어 — target 음절만 슬롯으로 */}
        <div className="flex items-end gap-1">
          {word.word.split("").map((ch, i) =>
            i === idx ? (
              <div key={i} className="flex flex-col items-center">
                <motion.div
                  animate={solved ? { scale: [1, 1.25, 1] } : {}}
                  transition={{ duration: 0.5 }}
                  className={clsx(
                    "glyph grid h-24 w-24 place-items-center rounded-2xl border-4 text-6xl font-bold shadow-card",
                    solved ? "border-mint bg-mint/30" : "card-paper border-dashed border-sky",
                  )}
                >
                  {shownTarget}
                </motion.div>
                <div className="mt-1 h-2 w-16 rounded-full bg-peach/70" />
                <div className="text-xs font-bold text-peach">받침 자리</div>
              </div>
            ) : (
              <div
                key={i}
                className="glyph grid h-20 w-16 place-items-center text-5xl font-bold text-ink/80"
              >
                {ch}
              </div>
            ),
          )}
        </div>
      </div>

      <AudioButton text={word.word} label="완성된 소리 듣기" />

      <div className="grid w-full grid-cols-4 gap-2">
        {choices.map((j) => {
          const isAnswer = j === correctJong;
          const isPicked = picked === j;
          const show = picked !== null;
          return (
            <motion.button
              key={j}
              whileTap={{ scale: 0.9 }}
              animate={
                show && isAnswer && isPicked ? { y: [0, -10, 0] } : {}
              }
              onClick={() => choose(j)}
              disabled={show}
              className={clsx(
                "btn-3d glyph grid h-20 place-items-center rounded-2xl border-4 text-4xl font-bold shadow-pop",
                !show && "card-paper border-transparent",
                show && isAnswer && "border-mint bg-mint/40",
                show && isPicked && !isAnswer && "border-peach bg-peach/40",
                show && !isAnswer && !isPicked && "card-paper border-transparent opacity-40",
              )}
            >
              {j}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {solved && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glyph rounded-chunk bg-butter px-5 py-2 text-2xl font-bold shadow-pop"
          >
            {base} + {correctJong} = {word.word}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
