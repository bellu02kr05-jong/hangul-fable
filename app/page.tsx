"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useGame, Mode } from "@/store/game";
import { useProgress } from "@/lib/useProgress";
import {
  activeProfile,
  setActive,
  addProfile,
  Profile,
} from "@/lib/progress";
import { initVoices, speak } from "@/lib/tts";
import { unlockAudio, playTap } from "@/lib/sounds";
import { vocative } from "@/lib/particle";

const STAGES: { stage: 1 | 2 | 3 | 4; title: string; emoji: string; desc: string }[] = [
  { stage: 1, title: "받침 없는 글자", emoji: "🍎", desc: "사과, 우유, 포도" },
  { stage: 2, title: "받침 7형제", emoji: "🐻", desc: "곰, 별, 집, 책" },
  { stage: 3, title: "숨은 받침 소리", emoji: "🌸", desc: "옷, 꽃, 잎, 앞" },
  { stage: 4, title: "어려운 겹받침", emoji: "🐔", desc: "닭, 흙, 값" },
];

const MODES: { mode: Mode | "mix"; title: string; emoji: string }[] = [
  { mode: "mix", title: "골고루 놀기", emoji: "🎡" },
  { mode: "listen", title: "듣고 고르기", emoji: "👂" },
  { mode: "build", title: "받침 끼우기", emoji: "🧩" },
  { mode: "sort", title: "받침 소리 찾기", emoji: "🔔" },
];

export default function Home() {
  const router = useRouter();
  const start = useGame((s) => s.start);
  useProgress(); // 리렌더 구독
  const [me, setMe] = useState<Profile | null>(null);
  const [sheet, setSheet] = useState<null | "profile" | "play">(null);

  useEffect(() => {
    initVoices();
    setMe(activeProfile());
  }, []);

  function refresh() {
    setMe({ ...activeProfile() });
  }

  function go(stage: 1 | 2 | 3 | 4 | "all", mode: Mode | "mix") {
    unlockAudio();
    start({ stage, mode });
    router.push("/play");
  }

  function quickStart() {
    unlockAudio();
    const p = activeProfile();
    speak(`${vocative(p.name)} 시작해보자!`);
    start({ stage: p.unlockedStage, mode: "mix" });
    router.push("/play");
  }

  return (
    <main className="relative flex flex-1 flex-col px-6 pb-8 pt-6">
      {/* 상단: 프로필 + 부모 */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            playTap();
            setSheet("profile");
          }}
          className="btn-3d flex items-center gap-2 rounded-full card-paper py-2 pl-2 pr-4 shadow-pop"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-butter text-xl">
            {me?.emoji ?? "🦊"}
          </span>
          <span className="text-lg font-bold">{me?.name ?? "친구"}</span>
          <span className="text-sm text-ink/50">▾</span>
        </button>

        <div className="flex items-center gap-2 rounded-full card-paper px-3 py-2 shadow-pop">
          <span className="text-lg">⭐</span>
          <span className="text-lg font-bold">{me?.stars ?? 0}</span>
        </div>
      </div>

      {/* 책 표지 */}
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, -3, 3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-8xl drop-shadow"
        >
          🦊
        </motion.div>
        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glyph text-center text-5xl font-bold leading-tight"
        >
          받침 <span className="batchim-underline">동화나라</span>
        </motion.h1>
        <p className="text-center text-lg font-bold text-ink/60">
          여우 호호랑 받침을 배워요
        </p>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={quickStart}
          className="btn-3d mt-4 w-full max-w-[340px] rounded-chunk bg-mint py-6 text-3xl font-bold text-ink shadow-card"
        >
          시작하기 ▶
        </motion.button>

        <button
          onClick={() => {
            playTap();
            setSheet("play");
          }}
          className="btn-3d w-full max-w-[340px] rounded-chunk card-paper py-4 text-xl font-bold shadow-pop"
        >
          골라서 놀기 🎒
        </button>
      </div>

      {/* 하단 메뉴 */}
      <div className="flex items-center justify-center gap-3">
        <Link
          href="/parent"
          className="btn-3d flex items-center gap-2 rounded-full card-paper px-4 py-2 text-base font-bold shadow-pop"
        >
          👪 엄마아빠
        </Link>
        <Link
          href="/about"
          className="btn-3d flex items-center gap-2 rounded-full card-paper px-4 py-2 text-base font-bold shadow-pop"
        >
          ❓ 도움말
        </Link>
      </div>

      {/* ----- 프로필 시트 ----- */}
      <AnimatePresence>
        {sheet === "profile" && (
          <ProfileSheet
            onClose={() => setSheet(null)}
            onChange={refresh}
          />
        )}
        {sheet === "play" && (
          <PlaySheet onClose={() => setSheet(null)} onPick={go} />
        )}
      </AnimatePresence>
    </main>
  );
}

function Sheet({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-end justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <motion.div
        initial={{ y: 400 }}
        animate={{ y: 0 }}
        exit={{ y: 400 }}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
        className="relative w-full max-w-[560px] rounded-t-[2rem] bg-paper p-6 shadow-soft"
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-ink/20" />
        {children}
      </motion.div>
    </motion.div>
  );
}

function ProfileSheet({ onClose, onChange }: { onClose: () => void; onChange: () => void }) {
  const store = useProgress();
  const [newName, setNewName] = useState("");
  return (
    <Sheet onClose={onClose}>
      <h2 className="mb-4 text-2xl font-bold">누가 놀까요?</h2>
      <div className="flex flex-col gap-2">
        {store.profiles.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              playTap();
              setActive(p.id);
              onChange();
              onClose();
            }}
            className={
              "btn-3d flex items-center gap-3 rounded-chunk border-4 px-4 py-3 text-left shadow-pop " +
              (p.id === store.activeId ? "border-mint bg-mint/30" : "card-paper border-transparent")
            }
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-butter text-2xl">
              {p.emoji}
            </span>
            <span className="flex-1">
              <span className="block text-xl font-bold">{p.name}</span>
              <span className="block text-sm text-ink/60">
                ⭐ {p.stars} · {p.unlockedStage}단계
              </span>
            </span>
            {p.id === store.activeId && <span className="text-2xl">✅</span>}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          maxLength={6}
          placeholder="새 친구 이름"
          className="flex-1 rounded-chunk card-paper px-4 py-3 text-lg font-bold outline-none"
        />
        <button
          onClick={() => {
            if (!newName.trim()) return;
            addProfile(newName);
            setNewName("");
            onChange();
            onClose();
          }}
          className="btn-3d rounded-chunk bg-sky px-5 py-3 text-lg font-bold text-white shadow-pop"
        >
          추가
        </button>
      </div>
    </Sheet>
  );
}

function PlaySheet({
  onClose,
  onPick,
}: {
  onClose: () => void;
  onPick: (stage: 1 | 2 | 3 | 4 | "all", mode: Mode | "mix") => void;
}) {
  const [stage, setStage] = useState<1 | 2 | 3 | 4>(2);
  return (
    <Sheet onClose={onClose}>
      <h2 className="mb-3 text-2xl font-bold">어떤 받침으로 놀까?</h2>
      <div className="mb-4 grid grid-cols-2 gap-2">
        {STAGES.map((s) => (
          <button
            key={s.stage}
            onClick={() => {
              playTap();
              setStage(s.stage);
            }}
            className={
              "btn-3d flex items-center gap-2 rounded-chunk border-4 px-3 py-3 text-left shadow-pop " +
              (stage === s.stage ? "border-mint bg-mint/30" : "card-paper border-transparent")
            }
          >
            <span className="text-2xl">{s.emoji}</span>
            <span>
              <span className="block text-base font-bold leading-tight">{s.title}</span>
              <span className="block text-xs text-ink/60">{s.desc}</span>
            </span>
          </button>
        ))}
      </div>

      <h2 className="mb-3 text-2xl font-bold">어떻게 놀까?</h2>
      <div className="grid grid-cols-2 gap-2">
        {MODES.map((m) => (
          <button
            key={m.mode}
            onClick={() => {
              playTap();
              onPick(stage, m.mode);
            }}
            className="btn-3d flex items-center gap-2 rounded-chunk card-paper px-3 py-4 text-left shadow-pop"
          >
            <span className="text-2xl">{m.emoji}</span>
            <span className="text-lg font-bold">{m.title}</span>
          </button>
        ))}
      </div>
    </Sheet>
  );
}
