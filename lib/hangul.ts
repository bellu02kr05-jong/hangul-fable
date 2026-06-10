/**
 * 한글 음절 분해/합성 엔진.
 * 받침(종성)을 떼었다 붙였다 하는 "받침 끼우기" 게임의 핵심.
 *
 * 한글 음절 = (초성 × 21 + 중성) × 28 + 종성 + 0xAC00
 */

const BASE = 0xac00;
const LAST = 0xd7a3;
const N_JUNG = 21;
const N_JONG = 28;

/** 초성 19 */
export const CHO = [
  "ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ",
  "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ",
];

/** 중성 21 */
export const JUNG = [
  "ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅘ",
  "ㅙ", "ㅚ", "ㅛ", "ㅜ", "ㅝ", "ㅞ", "ㅟ", "ㅠ", "ㅡ", "ㅢ", "ㅣ",
];

/** 종성 28 (0 = 받침 없음) */
export const JONG = [
  "", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ",
  "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ",
  "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ",
];

export type Decomposed = {
  cho: string;
  jung: string;
  jong: string; // "" 이면 받침 없음
};

/** 완성형 음절 한 글자를 초·중·종으로 분해 (한글 음절이 아니면 null) */
export function decompose(ch: string): Decomposed | null {
  if (!ch) return null;
  const code = ch.charCodeAt(0);
  if (code < BASE || code > LAST) return null;
  const idx = code - BASE;
  const cho = Math.floor(idx / (N_JUNG * N_JONG));
  const jung = Math.floor((idx % (N_JUNG * N_JONG)) / N_JONG);
  const jong = idx % N_JONG;
  return { cho: CHO[cho], jung: JUNG[jung], jong: JONG[jong] };
}

/** 초·중·종 자모로 음절 한 글자 합성 (잘못된 자모면 null) */
export function compose(cho: string, jung: string, jong: string = ""): string | null {
  const ci = CHO.indexOf(cho);
  const ji = JUNG.indexOf(jung);
  const ki = JONG.indexOf(jong);
  if (ci < 0 || ji < 0 || ki < 0) return null;
  const code = (ci * N_JUNG + ji) * N_JONG + ki + BASE;
  return String.fromCharCode(code);
}

/** 마지막 글자에 받침이 있는지 */
export function hasBatchim(ch: string): boolean {
  const d = decompose(ch);
  return !!d && d.jong !== "";
}

/** 음절에서 받침만 뗀 글자 (곰 → 고) */
export function stripBatchim(ch: string): string {
  const d = decompose(ch);
  if (!d) return ch;
  return compose(d.cho, d.jung, "") ?? ch;
}

/** 음절의 받침을 다른 받침으로 교체 (곰 + ㄱ → 곡), 빈 받침이면 제거 */
export function withBatchim(ch: string, jong: string): string {
  const d = decompose(ch);
  if (!d) return ch;
  return compose(d.cho, d.jung, jong) ?? ch;
}

/**
 * 단어에서 "받침 끼우기" 게임에 쓸 마지막 받침 음절을 찾는다.
 * 단어의 받침 있는 음절 중 가장 학습 가치가 큰(보통 마지막) 한 글자를 고른다.
 * @returns 받침 음절의 인덱스 (없으면 -1)
 */
export function batchimSyllableIndex(word: string): number {
  for (let i = word.length - 1; i >= 0; i--) {
    if (hasBatchim(word[i])) return i;
  }
  return -1;
}

/** 자모 낱자(ㄱ, ㅁ ...)의 한글 이름 — 받침 호명용 */
export const JAMO_NAME: Record<string, string> = {
  ㄱ: "기역", ㄲ: "쌍기역", ㄴ: "니은", ㄷ: "디귿", ㄸ: "쌍디귿",
  ㄹ: "리을", ㅁ: "미음", ㅂ: "비읍", ㅃ: "쌍비읍", ㅅ: "시옷",
  ㅆ: "쌍시옷", ㅇ: "이응", ㅈ: "지읒", ㅉ: "쌍지읒", ㅊ: "치읓",
  ㅋ: "키읔", ㅌ: "티읕", ㅍ: "피읖", ㅎ: "히읗",
  ㄳ: "기역시옷", ㄵ: "니은지읒", ㄶ: "니은히읗", ㄺ: "리을기역",
  ㄻ: "리을미음", ㄼ: "리을비읍", ㄽ: "리을시옷", ㄾ: "리을티읕",
  ㄿ: "리을피읖", ㅀ: "리을히읗", ㅄ: "비읍시옷",
};

export function jamoName(jamo: string): string {
  return JAMO_NAME[jamo] ?? jamo;
}
