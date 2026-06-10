# 받침 동화나라 (Fable Edition) 🦊

초등학교 1학년 아이가 **받침 있는 한글**을 쉽고 재미있게 익히는 동화책 웹게임.
여우 호호가 모든 글자를 소리로 읽어주기 때문에 글을 아직 못 읽는 아이도 혼자 놀 수 있다.

## 무엇이 다른가 (받침에 집중)

받침은 1학년이 가장 헷갈려 하는 부분이다. 이 앱은 받침만 정조준한다.

- **세 가지 놀이로 받침을 입체적으로 학습**
  1. 👂 **듣고 고르기** — 들은 단어를 4지선다로. 보기는 받침만 다르게 자동 생성(곰/공/곡/고).
  2. 🧩 **받침 끼우기** — 밑글자(고)에 받침(ㅁ)을 직접 끼워 글자(곰)를 완성. *받침이 글자를 바꾸는 구조*를 손으로 체득. (한글 음절 분해·합성 엔진)
  3. 🔔 **받침 소리 찾기** — “옷”의 받침 소리는? ㄷ! 7종성 대표음 훈련.
- **단계별 해금** — 받침없음 → 받침 7형제 → 숨은 받침(ㅅㅈㅊㅌㅍ→대표음) → 겹받침(닭·흙·값). 70% 이상 맞히면 다음 단계 자동 오픈.
- **약점 받침 자동 추적** — 자주 틀리는 받침 그룹을 기억해 더 자주 출제.
- **이름 호명** — “서준아 / 민지야” 호격조사 자동 처리.
- **보상** — 별 ⭐, 콤보 🔥, 종이가루 🎉, 마스코트 표정 반응.
- **엄마아빠 방** (PIN) — 정답률·약점 받침·놀이 기록 확인, 천천히 읽기 토글, 이름/PIN 변경.
- **다중 프로필** — 형제자매 따로 기록.
- **개인정보 0** — 로그인 없음, 모든 기록은 LocalStorage(기기 안)에만.

## 기술 스택

- Next.js 14 (App Router, Static Export `output: 'export'`)
- TypeScript · Tailwind CSS · Framer Motion · Zustand
- Web Speech API (TTS, ko-KR 또박또박) · Web Audio API(효과음 합성, 오디오 파일 0)
- 한글 음절 Unicode 분해/합성 엔진 (`lib/hangul.ts`)

## 개발

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # → out/ (정적 산출물)
```

## 배포

정적 사이트라 어디든 올라간다.

- **GitHub Pages** — `.github/workflows/deploy.yml` 가 main push 시 자동 빌드·배포.
  basePath 는 `PAGES_BASE_PATH` 환경변수로 주입(레포명).
- **Cloudflare Pages** — Framework: Next.js(Static HTML Export), Build: `npm run build`, Output: `out`.

## 폴더 구조

```
app/            홈(표지)·play(게임)·parent(부모방)·about
components/      Mascot·ScoreBar·Confetti·AudioButton·GameSession
  games/         ListenPick·BatchimBuild·SoundSort
lib/             hangul(분해합성)·tts·sounds·particle·distractor·encouragement·progress
data/            words(받침 단어풀 + 7종성 매핑)
store/           game(세션 오케스트레이션)
```

MIT License.
