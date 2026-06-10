/**
 * 게임 세션 상태 (Zustand).
 * 한 세션 = 라운드 N개. 라운드마다 게임 모드를 섞어 출제.
 * 약점 받침은 가중치로 더 자주 출제.
 */
import { create } from "zustand";
import { WORDS, Word, wordsByStage } from "@/data/words";
import { batchimSyllableIndex } from "@/lib/hangul";
import { weakBatchims } from "@/lib/progress";

export type Mode = "listen" | "build" | "sort";

export type Round = {
  mode: Mode;
  word: Word;
};

export type GameState = {
  rounds: Round[];
  index: number;
  correct: number;
  wrong: number;
  combo: number;
  bestCombo: number;
  starsEarned: number;
  status: "idle" | "playing" | "done";
  // actions
  start: (opts: StartOpts) => void;
  answer: (isCorrect: boolean) => void;
  next: () => void;
  reset: () => void;
};

export type StartOpts = {
  stage?: 1 | 2 | 3 | 4 | "all";
  mode?: Mode | "mix";
  count?: number;
  batchim?: string; // 특정 받침만 (약점 집중)
};

const SESSION_LEN = 10;

function pickN<T>(arr: T[], n: number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

/** "받침 끼우기" 는 받침 음절이 있는 단어만 가능 */
function buildable(w: Word): boolean {
  return batchimSyllableIndex(w.word) >= 0;
}

/** 단계에 맞는 모드 풀: 1단계는 듣기 위주, 위로 갈수록 끼우기/소리모으기 추가 */
function modeForStage(stage: number, idx: number): Mode {
  if (stage <= 1) return "listen";
  if (stage === 2) return idx % 2 === 0 ? "listen" : "build";
  // stage 3~4: 듣기/끼우기/소리모으기 3종 순환
  const cycle: Mode[] = ["listen", "build", "sort", "build"];
  return cycle[idx % cycle.length];
}

function buildSession(opts: StartOpts): Round[] {
  const count = opts.count ?? SESSION_LEN;

  // 후보 단어 풀
  let pool: Word[];
  if (opts.batchim) {
    pool = WORDS.filter((w) => w.batchim === opts.batchim);
  } else if (!opts.stage || opts.stage === "all") {
    pool = [...WORDS];
  } else {
    pool = wordsByStage(opts.stage);
    // 받침 학습이 목적이라 받침 없는(none) 단어가 과반이면 줄임
    if (opts.stage >= 2) pool = pool.filter((w) => w.batchim !== "none");
  }
  if (pool.length === 0) pool = [...WORDS];

  // 약점 받침 가중 — 약점 그룹 단어를 풀에 한 번 더 섞어 확률↑
  const weak = weakBatchims(3).map((w) => w.batchim);
  if (weak.length) {
    const boost = pool.filter((w) => weak.includes(w.batchim));
    pool = [...pool, ...boost];
  }

  const stageNum = typeof opts.stage === "number" ? opts.stage : 2;

  // 중복 단어 제거하며 count 개 선택
  const chosen: Word[] = [];
  const seen = new Set<string>();
  for (const w of pickN(pool, pool.length)) {
    if (seen.has(w.id)) continue;
    seen.add(w.id);
    chosen.push(w);
    if (chosen.length >= count) break;
  }
  // 모자라면 전체에서 보충
  if (chosen.length < count) {
    for (const w of pickN(WORDS, WORDS.length)) {
      if (seen.has(w.id)) continue;
      seen.add(w.id);
      chosen.push(w);
      if (chosen.length >= count) break;
    }
  }

  return chosen.map((word, i) => {
    let mode: Mode;
    if (opts.mode && opts.mode !== "mix") mode = opts.mode;
    else mode = modeForStage(word.batchim === "none" ? 1 : stageNum, i);
    // 받침 없는 단어는 끼우기 불가 → 듣기로
    if (mode === "build" && !buildable(word)) mode = "listen";
    return { mode, word };
  });
}

export const useGame = create<GameState>((set, get) => ({
  rounds: [],
  index: 0,
  correct: 0,
  wrong: 0,
  combo: 0,
  bestCombo: 0,
  starsEarned: 0,
  status: "idle",

  start: (opts) => {
    const rounds = buildSession(opts);
    set({
      rounds,
      index: 0,
      correct: 0,
      wrong: 0,
      combo: 0,
      bestCombo: 0,
      starsEarned: 0,
      status: "playing",
    });
  },

  answer: (isCorrect) => {
    const st = get();
    if (isCorrect) {
      const combo = st.combo + 1;
      // 별: 기본 1개 + 콤보 3 이상마다 보너스 1개
      const stars = 1 + (combo >= 3 ? 1 : 0);
      set({
        correct: st.correct + 1,
        combo,
        bestCombo: Math.max(st.bestCombo, combo),
        starsEarned: st.starsEarned + stars,
      });
    } else {
      set({ wrong: st.wrong + 1, combo: 0 });
    }
  },

  next: () => {
    const st = get();
    const ni = st.index + 1;
    if (ni >= st.rounds.length) set({ status: "done" });
    else set({ index: ni });
  },

  reset: () => set({ status: "idle", rounds: [], index: 0 }),
}));
