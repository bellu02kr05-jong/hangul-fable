/**
 * 칭찬·격려 멘트 풀. {vocative} {nameI} {name} 토큰 사용 가능.
 * 1학년이 글을 못 읽어도 마스코트가 TTS로 읽어줌.
 */
import { fill } from "./particle";

const CORRECT = [
  "{vocative}, 정답이야! 최고!",
  "와, 맞았어 {vocative}!",
  "딩동댕! {nameI} 진짜 잘한다!",
  "{vocative}, 받침을 정확히 찾았어!",
  "우와 멋지다 {vocative}!",
  "{nameI} 천재인데?",
  "정답! 박수 짝짝짝!",
  "그렇지 {vocative}, 바로 그거야!",
];

const WRONG = [
  "괜찮아 {vocative}, 다시 한 번 들어보자.",
  "음, 받침을 잘 들어봐 {vocative}.",
  "거의 다 왔어! 다시 해볼까?",
  "{vocative}, 천천히 들어보면 알 수 있어.",
  "아쉽다! 한 번 더 도전!",
];

const STREAK = [
  "{vocative}, 연속 정답이야! 불타오른다!",
  "와아 {nameI} 멈추지 않네!",
  "콤보 폭발! 대단해 {vocative}!",
  "{vocative} 오늘 컨디션 최고인데?",
];

const SESSION_DONE = [
  "{vocative}, 오늘도 한 권 다 읽었어! 정말 잘했어!",
  "동화 한 편 끝! {nameI} 받침 박사 다 됐네!",
  "{vocative}, 별을 이만큼이나 모았어! 최고야!",
];

function pick(arr: string[], seed: number): string {
  return arr[Math.abs(seed) % arr.length];
}

export function correctMsg(name: string, seed: number): string {
  return fill(pick(CORRECT, seed), name);
}
export function wrongMsg(name: string, seed: number): string {
  return fill(pick(WRONG, seed), name);
}
export function streakMsg(name: string, seed: number): string {
  return fill(pick(STREAK, seed), name);
}
export function sessionDoneMsg(name: string, seed: number): string {
  return fill(pick(SESSION_DONE, seed), name);
}

/** 오답 시 정답을 음성으로 짚어주는 멘트 — "서준아, 답은 곰이야!" */
export function answerHint(name: string, word: string): string {
  return `${fill("{vocative}", name)}, 답은 바로 "${word}"야!`;
}
