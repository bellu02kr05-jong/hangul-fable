/**
 * Web Audio API 효과음 합성 (오디오 파일 없이 코드로 생성).
 * 정답/오답/콤보/별 획득/버튼 탭 등.
 */

let ctx: AudioContext | null = null;

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

/** 첫 사용자 제스처에서 오디오 컨텍스트 깨우기 */
export function unlockAudio(): void {
  const c = ac();
  if (c && c.state === "suspended") c.resume().catch(() => {});
}

type ToneOpts = { freq: number; dur: number; type?: OscillatorType; gain?: number; delay?: number };

function tone({ freq, dur, type = "sine", gain = 0.2, delay = 0 }: ToneOpts) {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

/** 맞았을 때 — 밝은 상승 아르페지오 */
export function playCorrect() {
  tone({ freq: 523.25, dur: 0.14, type: "triangle", gain: 0.22 });
  tone({ freq: 659.25, dur: 0.14, type: "triangle", gain: 0.22, delay: 0.1 });
  tone({ freq: 783.99, dur: 0.22, type: "triangle", gain: 0.24, delay: 0.2 });
}

/** 틀렸을 때 — 부드러운 하강 (혼내지 않는 톤) */
export function playWrong() {
  tone({ freq: 330, dur: 0.18, type: "sine", gain: 0.16 });
  tone({ freq: 247, dur: 0.24, type: "sine", gain: 0.16, delay: 0.12 });
}

/** 별 획득 — 반짝 */
export function playStar() {
  tone({ freq: 880, dur: 0.1, type: "triangle", gain: 0.18 });
  tone({ freq: 1318.5, dur: 0.16, type: "triangle", gain: 0.18, delay: 0.07 });
}

/** 콤보 상승 — 단계별 음 높아짐 */
export function playCombo(level: number) {
  const base = 523.25 * Math.pow(1.0595, Math.min(level, 12));
  tone({ freq: base, dur: 0.12, type: "square", gain: 0.14 });
  tone({ freq: base * 1.5, dur: 0.16, type: "triangle", gain: 0.16, delay: 0.06 });
}

/** 버튼 탭 — 짧은 똑 */
export function playTap() {
  tone({ freq: 440, dur: 0.06, type: "sine", gain: 0.12 });
}

/** 받침 끼우는 순간 — 딸깍 결합음 */
export function playSnap() {
  tone({ freq: 392, dur: 0.05, type: "square", gain: 0.12 });
  tone({ freq: 587.33, dur: 0.1, type: "triangle", gain: 0.16, delay: 0.04 });
}

/** 세션 완료 팡파레 */
export function playFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) =>
    tone({ freq: f, dur: 0.3, type: "triangle", gain: 0.22, delay: i * 0.14 }),
  );
}
