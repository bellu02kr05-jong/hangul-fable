/**
 * "듣고 고르기" 게임의 오답 보기 생성.
 * 받침만 다르게 바꿔 진짜 헷갈리는 보기를 만든다 (곰 → 공, 곡, 고).
 */
import { Word, WORDS } from "@/data/words";
import { batchimSyllableIndex, decompose, withBatchim } from "./hangul";

/** 대표 7종성 + 받침 없음 — 바꿔치기 후보 */
const SWAP_JONG = ["", "ㄱ", "ㄴ", "ㄹ", "ㅁ", "ㅂ", "ㅇ"];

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

/**
 * 정답 단어에 대해 보기 4개(정답 포함)를 만든다.
 * 1) 단어에 distractors 가 명시돼 있으면 그걸 우선 사용
 * 2) 없으면 받침-음절의 종성을 다른 받침으로 바꿔 자동 생성
 */
export function buildChoices(word: Word, seed: number): string[] {
  const answer = word.word;
  const pool = new Set<string>();

  if (word.distractors?.length) {
    word.distractors.forEach((d) => {
      if (d && d !== answer) pool.add(d);
    });
  }

  // 자동 생성 — 받침 음절의 종성 스왑
  const idx = batchimSyllableIndex(answer);
  if (idx >= 0) {
    const d = decompose(answer[idx]);
    for (const jong of shuffle(SWAP_JONG, seed)) {
      if (pool.size >= 6) break;
      if (d && jong === d.jong) continue;
      const swapped = withBatchim(answer[idx], jong);
      const candidate = answer.slice(0, idx) + swapped + answer.slice(idx + 1);
      if (candidate !== answer) pool.add(candidate);
    }
  }

  // 받침이 없거나(스테이지1) 후보가 모자라면 비슷한 길이의 다른 단어로 보충
  if (pool.size < 3) {
    const sameLen = WORDS.filter(
      (w) => w.word !== answer && Math.abs(w.word.length - answer.length) <= 1,
    );
    for (const w of shuffle(sameLen, seed + 21)) {
      if (pool.size >= 3) break;
      pool.add(w.word);
    }
  }

  const distractors = shuffle([...pool], seed + 7).slice(0, 3);
  const choices = shuffle([answer, ...distractors], seed + 13);
  return choices;
}
