"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/store/game";
import { ScoreBar } from "@/components/ScoreBar";
import { Mascot, Mood } from "@/components/Mascot";
import { Confetti } from "@/components/Confetti";
import { ListenPick } from "@/components/games/ListenPick";
import { BatchimBuild } from "@/components/games/BatchimBuild";
import { SoundSort } from "@/components/games/SoundSort";
import { speak, speakSlow, initVoices } from "@/lib/tts";
import { unlockAudio, playStar, playCombo, playFanfare } from "@/lib/sounds";
import {
  activeProfile,
  recordAnswer,
  noteCombo,
  addStars,
  finishSession,
} from "@/lib/progress";
import { correctMsg, wrongMsg, streakMsg, answerHint, sessionDoneMsg } from "@/lib/encouragement";

type Feedback = { correct: boolean; msg: string } | null;

export function GameSession() {
  const router = useRouter();
  const game = useGame();
  const { rounds, index, status } = game;
  const round = rounds[index];

  const [feedback, setFeedback] = useState<Feedback>(null);
  const [confettiKey, setConfettiKey] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const nameRef = useRef<string>("친구");
  const seedRef = useRef(1);
  const recordedDone = useRef(false);

  useEffect(() => {
    initVoices();
    unlockAudio();
    nameRef.current = activeProfile().name;
  }, []);

  // 라운드 바뀌면 피드백 초기화
  useEffect(() => {
    setFeedback(null);
    setMood("think");
    seedRef.current = (index + 1) * 31 + rounds.length * 7;
  }, [index, rounds.length]);

  // 세션 종료 시 기록 1회
  useEffect(() => {
    if (status === "done" && !recordedDone.current) {
      recordedDone.current = true;
      addStars(game.starsEarned);
      noteCombo(game.bestCombo);
      finishSession(game.correct, rounds.length);
      playFanfare();
      const name = nameRef.current;
      setTimeout(() => speak(sessionDoneMsg(name, game.correct)), 600);
    }
  }, [status, game.starsEarned, game.bestCombo, game.correct, rounds.length]);

  if (!round && status !== "done") {
    return (
      <div className="grid flex-1 place-items-center text-xl font-bold text-ink/60">
        준비 중...
      </div>
    );
  }

  function handleAnswered(correct: boolean) {
    if (!round) return;
    const name = nameRef.current;
    recordAnswer(round.word.batchim, correct);
    game.answer(correct);

    if (correct) {
      const nextCombo = game.combo + 1;
      const msg = nextCombo >= 3 ? streakMsg(name, index) : correctMsg(name, index);
      setMood(nextCombo >= 3 ? "cheer" : "happy");
      setConfettiKey((k) => k + 1);
      playStar();
      if (nextCombo >= 3) playCombo(nextCombo);
      setFeedback({ correct: true, msg });
      speak(msg);
      // 정답은 잠시 후 자동으로 다음
      setTimeout(() => advance(), 1700);
    } else {
      setMood("sad");
      const msg = wrongMsg(name, index);
      setFeedback({ correct: false, msg });
      // 정답을 또박또박 다시 들려줌
      speak(msg, {
        onEnd: () => speakSlow(answerHint(name, round.word.word)),
      });
    }
  }

  function advance() {
    setFeedback(null);
    game.next();
  }

  function quit() {
    game.reset();
    router.push("/");
  }

  // ----- 결과 화면 -----
  if (status === "done") {
    const total = rounds.length;
    const pct = total ? Math.round((game.correct / total) * 100) : 0;
    const grade = pct >= 90 ? "별 다섯개!" : pct >= 70 ? "아주 잘했어!" : "잘했어!";
    const stars = Math.max(1, Math.round(pct / 20));
    return (
      <div className="relative flex flex-1 flex-col items-center justify-center gap-6 px-6">
        <Confetti trigger={confettiKey + 99} count={40} />
        <motion.div
          initial={{ scale: 0.5, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          className="text-7xl"
        >
          🏆
        </motion.div>
        <div className="text-center">
          <div className="text-3xl font-bold">{grade}</div>
          <div className="mt-1 text-lg text-ink/70">
            {total}개 중 {game.correct}개 정답
          </div>
        </div>
        <div className="text-4xl">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i}>{i < stars ? "⭐" : "☆"}</span>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-chunk card-paper px-6 py-3 text-2xl font-bold shadow-pop">
          <span>⭐</span>
          <span>+{game.starsEarned}</span>
          <span className="ml-2 text-lg text-ink/60">최고 콤보 🔥{game.bestCombo}</span>
        </div>
        <div className="mt-2 flex w-full max-w-[360px] flex-col gap-3">
          <button
            onClick={() => {
              recordedDone.current = false;
              game.start({ stage: activeProfile().unlockedStage, mode: "mix" });
            }}
            className="btn-3d rounded-chunk bg-mint py-4 text-2xl font-bold text-ink shadow-pop"
          >
            한 번 더! 🔁
          </button>
          <button
            onClick={quit}
            className="btn-3d rounded-chunk card-paper py-4 text-xl font-bold shadow-pop"
          >
            집으로 🏠
          </button>
        </div>
      </div>
    );
  }

  // ----- 플레이 화면 -----
  return (
    <div className="relative flex flex-1 flex-col">
      <Confetti trigger={confettiKey} count={24} />
      <ScoreBar
        index={index}
        total={rounds.length}
        stars={game.starsEarned}
        combo={game.combo}
        onQuit={quit}
      />

      <div className="flex flex-1 flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
            className="flex flex-1 flex-col"
          >
            {round.mode === "listen" && (
              <ListenPick word={round.word} seed={seedRef.current} onAnswered={handleAnswered} />
            )}
            {round.mode === "build" && (
              <BatchimBuild word={round.word} seed={seedRef.current} onAnswered={handleAnswered} />
            )}
            {round.mode === "sort" && (
              <SoundSort word={round.word} seed={seedRef.current} onAnswered={handleAnswered} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 피드백 바 */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            exit={{ y: 160 }}
            className="sticky bottom-0 z-20 flex items-center justify-between gap-3 border-t-4 border-[rgba(74,53,38,0.10)] bg-paper/95 px-4 py-3 backdrop-blur"
          >
            <Mascot mood={mood} message={feedback.msg} size={64} />
            {!feedback.correct && (
              <button
                onClick={advance}
                className="btn-3d shrink-0 rounded-chunk bg-sky px-6 py-4 text-xl font-bold text-white shadow-pop"
              >
                다음 →
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
