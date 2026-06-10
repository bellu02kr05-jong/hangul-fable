/**
 * Web Speech API 한국어 TTS 래퍼.
 * 아이용이라 또박또박(느린 속도) + 한국어 음성 우선 선택.
 */

let cachedVoice: SpeechSynthesisVoice | null = null;
let voicesReady = false;

function pickKoreanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  // ko-KR 우선, 여성/자연스러운 음성 선호
  const ko = voices.filter((v) => v.lang?.toLowerCase().startsWith("ko"));
  if (!ko.length) return null;
  const preferred =
    ko.find((v) => /female|yuna|heami|google/i.test(v.name)) ?? ko[0];
  return preferred;
}

export function initVoices(): void {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const load = () => {
    cachedVoice = pickKoreanVoice();
    voicesReady = true;
  };
  load();
  window.speechSynthesis.onvoiceschanged = load;
}

export type SpeakOpts = {
  rate?: number; // 0.1 ~ 10 (기본 0.85, 또박또박)
  pitch?: number; // 0 ~ 2
  onEnd?: () => void;
};

/** 즉시 말하기 (이전 발화는 취소) */
export function speak(text: string, opts: SpeakOpts = {}): void {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    opts.onEnd?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ko-KR";
    u.rate = opts.rate ?? 0.85;
    u.pitch = opts.pitch ?? 1.05;
    if (!cachedVoice) cachedVoice = pickKoreanVoice();
    if (cachedVoice) u.voice = cachedVoice;
    if (opts.onEnd) u.onend = () => opts.onEnd!();
    window.speechSynthesis.speak(u);
  } catch {
    opts.onEnd?.();
  }
}

/** 천천히 또박또박 (모르는 단어 다시 듣기) */
export function speakSlow(text: string, opts: SpeakOpts = {}): void {
  speak(text, { ...opts, rate: 0.55 });
}

export function stopSpeaking(): void {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function ttsAvailable(): boolean {
  return (
    typeof window !== "undefined" &&
    !!window.speechSynthesis &&
    "SpeechSynthesisUtterance" in window
  );
}
