/**
 * 진행도 영속 (LocalStorage). 로그인 없음, 기기 안에만 저장.
 * - 다중 프로필 (서준 / 소은 ...)
 * - 별·콤보·세션 기록
 * - 받침 그룹별 정답/오답 → 약점 자동 추적
 * - 부모 모드 PIN
 * 작은 pub/sub 로 React 구독 가능 (useSyncExternalStore).
 */

const KEY = "hangul-fable:v1";

export type Profile = {
  id: string;
  name: string;
  emoji: string;
  stars: number;
  bestCombo: number;
  sessionsDone: number;
  totalCorrect: number;
  totalWrong: number;
  perBatchim: Record<string, { correct: number; wrong: number }>;
  history: { at: number; correct: number; total: number }[];
  unlockedStage: 1 | 2 | 3 | 4;
  lastPlayed: number;
};

export type Store = {
  profiles: Profile[];
  activeId: string | null;
  pin: string;
  slowMode: boolean;
};

const DEFAULT_PROFILE_EMOJIS = ["🦊", "🐰", "🐻", "🐯", "🐱", "🐥"];

function newProfile(name: string, emoji?: string): Profile {
  return {
    id: `p_${Date.now().toString(36)}_${Math.floor(Math.random() * 1e4)}`,
    name,
    emoji: emoji ?? DEFAULT_PROFILE_EMOJIS[0],
    stars: 0,
    bestCombo: 0,
    sessionsDone: 0,
    totalCorrect: 0,
    totalWrong: 0,
    perBatchim: {},
    history: [],
    unlockedStage: 1,
    lastPlayed: 0,
  };
}

function defaultStore(): Store {
  const seojun = newProfile("서준", "🦊");
  return {
    profiles: [seojun],
    activeId: seojun.id,
    pin: "1234",
    slowMode: false,
  };
}

let cache: Store | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export function load(): Store {
  if (cache) return cache;
  if (typeof window === "undefined") {
    cache = defaultStore();
    return cache;
  }
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Store;
      if (parsed?.profiles?.length) {
        cache = parsed;
        if (!cache.activeId || !cache.profiles.find((p) => p.id === cache!.activeId)) {
          cache.activeId = cache.profiles[0].id;
        }
        return cache;
      }
    }
  } catch {
    /* 손상된 데이터는 무시하고 기본값 */
  }
  cache = defaultStore();
  save();
  return cache;
}

export function save() {
  if (typeof window === "undefined" || !cache) return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* 용량 초과 등 무시 */
  }
  emit();
}

export function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getSnapshot(): Store {
  return load();
}

// ----- 프로필 -----
export function activeProfile(): Profile {
  const s = load();
  return s.profiles.find((p) => p.id === s.activeId) ?? s.profiles[0];
}

export function setActive(id: string) {
  const s = load();
  if (s.profiles.find((p) => p.id === id)) {
    s.activeId = id;
    save();
  }
}

export function addProfile(name: string): Profile {
  const s = load();
  const emoji = DEFAULT_PROFILE_EMOJIS[s.profiles.length % DEFAULT_PROFILE_EMOJIS.length];
  const p = newProfile(name.trim() || "친구", emoji);
  s.profiles.push(p);
  s.activeId = p.id;
  save();
  return p;
}

export function renameProfile(id: string, name: string) {
  const s = load();
  const p = s.profiles.find((x) => x.id === id);
  if (p) {
    p.name = name.trim() || p.name;
    save();
  }
}

export function setProfileEmoji(id: string, emoji: string) {
  const s = load();
  const p = s.profiles.find((x) => x.id === id);
  if (p) {
    p.emoji = emoji;
    save();
  }
}

export function removeProfile(id: string) {
  const s = load();
  if (s.profiles.length <= 1) return;
  s.profiles = s.profiles.filter((p) => p.id !== id);
  if (s.activeId === id) s.activeId = s.profiles[0].id;
  save();
}

// ----- 기록 -----
export function recordAnswer(batchim: string, correct: boolean) {
  const s = load();
  const p = activeProfile();
  const b = (p.perBatchim[batchim] ??= { correct: 0, wrong: 0 });
  if (correct) {
    b.correct += 1;
    p.totalCorrect += 1;
  } else {
    b.wrong += 1;
    p.totalWrong += 1;
  }
  p.lastPlayed = Date.now();
  void s;
  save();
}

export function addStars(n: number) {
  activeProfile().stars += n;
  save();
}

export function noteCombo(combo: number) {
  const p = activeProfile();
  if (combo > p.bestCombo) p.bestCombo = combo;
  save();
}

export function finishSession(correct: number, total: number) {
  const p = activeProfile();
  p.sessionsDone += 1;
  p.history.push({ at: Date.now(), correct, total });
  if (p.history.length > 60) p.history = p.history.slice(-60);
  // 정답률 좋으면 다음 단계 해금
  if (total > 0 && correct / total >= 0.7 && p.unlockedStage < 4) {
    p.unlockedStage = (p.unlockedStage + 1) as 1 | 2 | 3 | 4;
  }
  save();
}

/** 약점 받침 그룹 — 오답 비율 높은 순 (최소 2회 이상 시도) */
export function weakBatchims(limit = 5): { batchim: string; correct: number; wrong: number; rate: number }[] {
  const p = activeProfile();
  return Object.entries(p.perBatchim)
    .map(([batchim, v]) => ({
      batchim,
      correct: v.correct,
      wrong: v.wrong,
      rate: v.wrong / Math.max(1, v.correct + v.wrong),
    }))
    .filter((x) => x.correct + x.wrong >= 2 && x.wrong > 0)
    .sort((a, b) => b.rate - a.rate)
    .slice(0, limit);
}

// ----- 설정 -----
export function setSlowMode(on: boolean) {
  load().slowMode = on;
  save();
}
export function getSlowMode(): boolean {
  return load().slowMode;
}
export function checkPin(pin: string): boolean {
  return load().pin === pin;
}
export function setPin(pin: string) {
  if (/^\d{4}$/.test(pin)) {
    load().pin = pin;
    save();
  }
}

export function resetProfileProgress(id: string) {
  const s = load();
  const p = s.profiles.find((x) => x.id === id);
  if (!p) return;
  p.stars = 0;
  p.bestCombo = 0;
  p.sessionsDone = 0;
  p.totalCorrect = 0;
  p.totalWrong = 0;
  p.perBatchim = {};
  p.history = [];
  p.unlockedStage = 1;
  save();
}
