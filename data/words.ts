/**
 * 받침 학습 단어 풀.
 * batchim = 받침 그룹(7종성 대표음 매핑 포함). distractors = 받침만 다른 헷갈림 보기.
 */

export type BatchimGroup =
  | "none"
  | "ㄱ" | "ㄴ" | "ㄷ" | "ㄹ" | "ㅁ" | "ㅂ" | "ㅇ"
  | "ㅅ→ㄷ" | "ㅈ→ㄷ" | "ㅊ→ㄷ" | "ㅌ→ㄷ" | "ㅍ→ㅂ" | "ㅋ→ㄱ"
  | "ㅎ" | "ㄲ→ㄱ" | "ㅆ→ㄷ"
  | "ㄺ" | "ㄻ" | "ㄼ" | "ㅀ" | "ㅄ" | "ㄵ" | "ㄶ";

/** 받침 그룹 → 실제 발음되는 7종성 대표음 (소리 모으기 게임의 정답 기준) */
export const REPRESENTATIVE: Record<BatchimGroup, "none" | "ㄱ" | "ㄴ" | "ㄷ" | "ㄹ" | "ㅁ" | "ㅂ" | "ㅇ"> = {
  none: "none",
  ㄱ: "ㄱ", ㄴ: "ㄴ", ㄷ: "ㄷ", ㄹ: "ㄹ", ㅁ: "ㅁ", ㅂ: "ㅂ", ㅇ: "ㅇ",
  "ㅅ→ㄷ": "ㄷ", "ㅈ→ㄷ": "ㄷ", "ㅊ→ㄷ": "ㄷ", "ㅌ→ㄷ": "ㄷ", "ㅆ→ㄷ": "ㄷ",
  "ㅍ→ㅂ": "ㅂ", "ㅋ→ㄱ": "ㄱ", "ㄲ→ㄱ": "ㄱ", "ㅎ": "ㄷ",
  "ㄺ": "ㄱ", "ㄻ": "ㅁ", "ㄼ": "ㄹ", "ㅀ": "ㄹ", "ㅄ": "ㅂ", "ㄵ": "ㄴ", "ㄶ": "ㄴ",
};

export type Word = {
  id: string;
  word: string;
  emoji: string;
  batchim: BatchimGroup;
  syllables: number;
  stage: 1 | 2 | 3 | 4;
  distractors?: string[];
};

export const WORDS: Word[] = [
  // ============================================================
  // Stage 1 — 받침 없는 단어 (워밍업)
  // ============================================================
  { id: "사과", word: "사과", emoji: "🍎", batchim: "none", syllables: 2, stage: 1 },
  { id: "바나나", word: "바나나", emoji: "🍌", batchim: "none", syllables: 3, stage: 1 },
  { id: "포도", word: "포도", emoji: "🍇", batchim: "none", syllables: 2, stage: 1 },
  { id: "딸기", word: "딸기", emoji: "🍓", batchim: "none", syllables: 2, stage: 1 },
  { id: "오이", word: "오이", emoji: "🥒", batchim: "none", syllables: 2, stage: 1 },
  { id: "고구마", word: "고구마", emoji: "🍠", batchim: "none", syllables: 3, stage: 1 },
  { id: "토마토", word: "토마토", emoji: "🍅", batchim: "none", syllables: 3, stage: 1 },
  { id: "우유", word: "우유", emoji: "🥛", batchim: "none", syllables: 2, stage: 1 },
  { id: "치즈", word: "치즈", emoji: "🧀", batchim: "none", syllables: 2, stage: 1 },
  { id: "피자", word: "피자", emoji: "🍕", batchim: "none", syllables: 2, stage: 1 },
  { id: "과자", word: "과자", emoji: "🍪", batchim: "none", syllables: 2, stage: 1 },
  { id: "주스", word: "주스", emoji: "🧃", batchim: "none", syllables: 2, stage: 1 },
  { id: "토끼", word: "토끼", emoji: "🐰", batchim: "none", syllables: 2, stage: 1 },
  { id: "코끼리", word: "코끼리", emoji: "🐘", batchim: "none", syllables: 3, stage: 1 },
  { id: "사자", word: "사자", emoji: "🦁", batchim: "none", syllables: 2, stage: 1 },
  { id: "고래", word: "고래", emoji: "🐳", batchim: "none", syllables: 2, stage: 1 },
  { id: "다람쥐", word: "다람쥐", emoji: "🐿️", batchim: "none", syllables: 3, stage: 1 },
  { id: "기차", word: "기차", emoji: "🚂", batchim: "none", syllables: 2, stage: 1 },
  { id: "버스", word: "버스", emoji: "🚌", batchim: "none", syllables: 2, stage: 1 },
  { id: "모자", word: "모자", emoji: "🎩", batchim: "none", syllables: 2, stage: 1 },
  { id: "의자", word: "의자", emoji: "🪑", batchim: "none", syllables: 2, stage: 1 },
  { id: "바지", word: "바지", emoji: "👖", batchim: "none", syllables: 2, stage: 1 },
  { id: "치마", word: "치마", emoji: "👗", batchim: "none", syllables: 2, stage: 1 },
  { id: "가위", word: "가위", emoji: "✂️", batchim: "none", syllables: 2, stage: 1 },
  { id: "라디오", word: "라디오", emoji: "📻", batchim: "none", syllables: 3, stage: 1 },
  { id: "카메라", word: "카메라", emoji: "📷", batchim: "none", syllables: 3, stage: 1 },
  { id: "지우개", word: "지우개", emoji: "🧽", batchim: "none", syllables: 3, stage: 1 },
  { id: "나무", word: "나무", emoji: "🌳", batchim: "none", syllables: 2, stage: 1 },
  { id: "바다", word: "바다", emoji: "🌊", batchim: "none", syllables: 2, stage: 1 },
  { id: "모래", word: "모래", emoji: "🏖️", batchim: "none", syllables: 2, stage: 1 },
  { id: "노래", word: "노래", emoji: "🎵", batchim: "none", syllables: 2, stage: 1 },
  { id: "머리", word: "머리", emoji: "👤", batchim: "none", syllables: 2, stage: 1 },
  { id: "다리", word: "다리", emoji: "🦵", batchim: "none", syllables: 2, stage: 1 },
  { id: "아빠", word: "아빠", emoji: "👨", batchim: "none", syllables: 2, stage: 1 },
  { id: "누나", word: "누나", emoji: "👩", batchim: "none", syllables: 2, stage: 1 },

  // ============================================================
  // Stage 2 — 대표 받침 7개 (ㄱㄴㄷㄹㅁㅂㅇ)
  // ============================================================

  // ----- ㄱ 받침 [k] -----
  { id: "책", word: "책", emoji: "📖", batchim: "ㄱ", syllables: 1, stage: 2, distractors: ["채", "챙", "챔"] },
  { id: "박", word: "박", emoji: "🥥", batchim: "ㄱ", syllables: 1, stage: 2, distractors: ["바", "방", "밤"] },
  { id: "떡", word: "떡", emoji: "🍡", batchim: "ㄱ", syllables: 1, stage: 2, distractors: ["떠", "떰", "떵"] },
  { id: "약", word: "약", emoji: "💊", batchim: "ㄱ", syllables: 1, stage: 2, distractors: ["야", "양", "얌"] },
  { id: "죽", word: "죽", emoji: "🥣", batchim: "ㄱ", syllables: 1, stage: 2, distractors: ["주", "줌", "줄"] },
  { id: "백", word: "백", emoji: "💯", batchim: "ㄱ", syllables: 1, stage: 2, distractors: ["배", "뱀", "뱅"] },
  { id: "수박", word: "수박", emoji: "🍉", batchim: "ㄱ", syllables: 2, stage: 2 },
  { id: "학교", word: "학교", emoji: "🏫", batchim: "ㄱ", syllables: 2, stage: 2 },
  { id: "가족", word: "가족", emoji: "👨‍👩‍👧‍👦", batchim: "ㄱ", syllables: 2, stage: 2 },
  { id: "음악", word: "음악", emoji: "🎵", batchim: "ㄱ", syllables: 2, stage: 2 },
  { id: "거북이", word: "거북이", emoji: "🐢", batchim: "ㄱ", syllables: 3, stage: 2 },
  { id: "박수", word: "박수", emoji: "👏", batchim: "ㄱ", syllables: 2, stage: 2 },
  { id: "택시", word: "택시", emoji: "🚕", batchim: "ㄱ", syllables: 2, stage: 2 },
  { id: "옥수수", word: "옥수수", emoji: "🌽", batchim: "ㄱ", syllables: 3, stage: 2 },

  // ----- ㄴ 받침 [n] -----
  { id: "산", word: "산", emoji: "⛰️", batchim: "ㄴ", syllables: 1, stage: 2, distractors: ["사", "삼", "상"] },
  { id: "문", word: "문", emoji: "🚪", batchim: "ㄴ", syllables: 1, stage: 2, distractors: ["무", "물", "뭄"] },
  { id: "눈", word: "눈", emoji: "❄️", batchim: "ㄴ", syllables: 1, stage: 2, distractors: ["누", "눔", "눙"] },
  { id: "신", word: "신", emoji: "👟", batchim: "ㄴ", syllables: 1, stage: 2, distractors: ["시", "심", "싱"] },
  { id: "손", word: "손", emoji: "✋", batchim: "ㄴ", syllables: 1, stage: 2, distractors: ["소", "솜", "송"] },
  { id: "친구", word: "친구", emoji: "🧑‍🤝‍🧑", batchim: "ㄴ", syllables: 2, stage: 2 },
  { id: "우산", word: "우산", emoji: "☂️", batchim: "ㄴ", syllables: 2, stage: 2 },
  { id: "신발", word: "신발", emoji: "👟", batchim: "ㄴ", syllables: 2, stage: 2 },
  { id: "안경", word: "안경", emoji: "👓", batchim: "ㄴ", syllables: 2, stage: 2 },
  { id: "사진", word: "사진", emoji: "📷", batchim: "ㄴ", syllables: 2, stage: 2 },
  { id: "인형", word: "인형", emoji: "🪆", batchim: "ㄴ", syllables: 2, stage: 2 },
  { id: "시간", word: "시간", emoji: "⏰", batchim: "ㄴ", syllables: 2, stage: 2 },
  { id: "단추", word: "단추", emoji: "🔘", batchim: "ㄴ", syllables: 2, stage: 2 },
  { id: "산책", word: "산책", emoji: "🚶", batchim: "ㄴ", syllables: 2, stage: 2 },

  // ----- ㄷ 받침 [t] -----
  { id: "닫다", word: "닫다", emoji: "🚪", batchim: "ㄷ", syllables: 2, stage: 2 },
  { id: "받다", word: "받다", emoji: "🤲", batchim: "ㄷ", syllables: 2, stage: 2 },
  { id: "굳다", word: "굳다", emoji: "🥶", batchim: "ㄷ", syllables: 2, stage: 2 },

  // ----- ㄹ 받침 [l] -----
  { id: "별", word: "별", emoji: "⭐", batchim: "ㄹ", syllables: 1, stage: 2, distractors: ["벼", "범", "병"] },
  { id: "발", word: "발", emoji: "🦶", batchim: "ㄹ", syllables: 1, stage: 2, distractors: ["바", "밤", "밥"] },
  { id: "달", word: "달", emoji: "🌙", batchim: "ㄹ", syllables: 1, stage: 2, distractors: ["다", "담", "당"] },
  { id: "물", word: "물", emoji: "💧", batchim: "ㄹ", syllables: 1, stage: 2, distractors: ["무", "문", "뭄"] },
  { id: "말", word: "말", emoji: "🐎", batchim: "ㄹ", syllables: 1, stage: 2, distractors: ["마", "맘", "망"] },
  { id: "길", word: "길", emoji: "🛣️", batchim: "ㄹ", syllables: 1, stage: 2, distractors: ["기", "김", "긴"] },
  { id: "칼", word: "칼", emoji: "🔪", batchim: "ㄹ", syllables: 1, stage: 2, distractors: ["카", "캄", "캉"] },
  { id: "딸", word: "딸", emoji: "👧", batchim: "ㄹ", syllables: 1, stage: 2, distractors: ["따", "땅", "땀"] },
  { id: "물고기", word: "물고기", emoji: "🐟", batchim: "ㄹ", syllables: 3, stage: 2 },
  { id: "연필", word: "연필", emoji: "✏️", batchim: "ㄹ", syllables: 2, stage: 2 },
  { id: "선물", word: "선물", emoji: "🎁", batchim: "ㄹ", syllables: 2, stage: 2 },
  { id: "거울", word: "거울", emoji: "🪞", batchim: "ㄹ", syllables: 2, stage: 2 },
  { id: "달걀", word: "달걀", emoji: "🥚", batchim: "ㄹ", syllables: 2, stage: 2 },
  { id: "할머니", word: "할머니", emoji: "👵", batchim: "ㄹ", syllables: 3, stage: 2 },

  // ----- ㅁ 받침 [m] -----
  { id: "곰", word: "곰", emoji: "🐻", batchim: "ㅁ", syllables: 1, stage: 2, distractors: ["고", "공", "곡"] },
  { id: "잠", word: "잠", emoji: "😴", batchim: "ㅁ", syllables: 1, stage: 2, distractors: ["자", "장", "잡"] },
  { id: "꿈", word: "꿈", emoji: "💭", batchim: "ㅁ", syllables: 1, stage: 2, distractors: ["꾸", "꿍", "꿉"] },
  { id: "밤", word: "밤", emoji: "🌃", batchim: "ㅁ", syllables: 1, stage: 2, distractors: ["바", "방", "발"] },
  { id: "감", word: "감", emoji: "🟠", batchim: "ㅁ", syllables: 1, stage: 2, distractors: ["가", "강", "각"] },
  { id: "김", word: "김", emoji: "🍙", batchim: "ㅁ", syllables: 1, stage: 2, distractors: ["기", "길", "긴"] },
  { id: "봄", word: "봄", emoji: "🌸", batchim: "ㅁ", syllables: 1, stage: 2, distractors: ["보", "본", "봉"] },
  { id: "엄마", word: "엄마", emoji: "👩", batchim: "ㅁ", syllables: 2, stage: 2 },
  { id: "사람", word: "사람", emoji: "🧍", batchim: "ㅁ", syllables: 2, stage: 2 },
  { id: "이름", word: "이름", emoji: "🪪", batchim: "ㅁ", syllables: 2, stage: 2 },
  { id: "김밥", word: "김밥", emoji: "🍙", batchim: "ㅁ", syllables: 2, stage: 2 },
  { id: "여름", word: "여름", emoji: "☀️", batchim: "ㅁ", syllables: 2, stage: 2 },
  { id: "구름", word: "구름", emoji: "☁️", batchim: "ㅁ", syllables: 2, stage: 2 },
  { id: "얼음", word: "얼음", emoji: "🧊", batchim: "ㅁ", syllables: 2, stage: 2 },

  // ----- ㅂ 받침 [p] -----
  { id: "집", word: "집", emoji: "🏠", batchim: "ㅂ", syllables: 1, stage: 2, distractors: ["지", "짐", "징"] },
  { id: "밥", word: "밥", emoji: "🍚", batchim: "ㅂ", syllables: 1, stage: 2, distractors: ["바", "방", "발"] },
  { id: "입", word: "입", emoji: "👄", batchim: "ㅂ", syllables: 1, stage: 2, distractors: ["이", "임", "잉"] },
  { id: "답", word: "답", emoji: "✅", batchim: "ㅂ", syllables: 1, stage: 2, distractors: ["다", "담", "당"] },
  { id: "컵", word: "컵", emoji: "☕", batchim: "ㅂ", syllables: 1, stage: 2, distractors: ["커", "컴", "컹"] },
  { id: "탑", word: "탑", emoji: "🗼", batchim: "ㅂ", syllables: 1, stage: 2, distractors: ["타", "탈", "탕"] },
  { id: "삽", word: "삽", emoji: "⛏️", batchim: "ㅂ", syllables: 1, stage: 2, distractors: ["사", "삼", "상"] },
  { id: "수업", word: "수업", emoji: "📚", batchim: "ㅂ", syllables: 2, stage: 2 },
  { id: "지갑", word: "지갑", emoji: "👛", batchim: "ㅂ", syllables: 2, stage: 2 },
  { id: "입술", word: "입술", emoji: "👄", batchim: "ㅂ", syllables: 2, stage: 2 },

  // ----- ㅇ 받침 [ŋ] -----
  { id: "공", word: "공", emoji: "⚽", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["고", "곰", "곡"] },
  { id: "강", word: "강", emoji: "🏞️", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["가", "감", "각"] },
  { id: "빵", word: "빵", emoji: "🍞", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["빠", "빰", "빡"] },
  { id: "콩", word: "콩", emoji: "🫘", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["코", "콤", "콕"] },
  { id: "형", word: "형", emoji: "👦", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["혀", "현", "혐"] },
  { id: "종", word: "종", emoji: "🔔", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["조", "좀", "족"] },
  { id: "방", word: "방", emoji: "🛏️", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["바", "밤", "발"] },
  { id: "왕", word: "왕", emoji: "👑", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["와", "왈", "왐"] },
  { id: "용", word: "용", emoji: "🐉", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["요", "윤", "율"] },
  { id: "땅", word: "땅", emoji: "🟫", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["따", "딴", "딸"] },
  { id: "총", word: "총", emoji: "🔫", batchim: "ㅇ", syllables: 1, stage: 2, distractors: ["초", "촐", "촘"] },
  { id: "고양이", word: "고양이", emoji: "🐱", batchim: "ㅇ", syllables: 3, stage: 2 },
  { id: "강아지", word: "강아지", emoji: "🐶", batchim: "ㅇ", syllables: 3, stage: 2 },
  { id: "병아리", word: "병아리", emoji: "🐤", batchim: "ㅇ", syllables: 3, stage: 2 },
  { id: "공룡", word: "공룡", emoji: "🦖", batchim: "ㅇ", syllables: 2, stage: 2 },
  { id: "사랑", word: "사랑", emoji: "❤️", batchim: "ㅇ", syllables: 2, stage: 2 },
  { id: "사탕", word: "사탕", emoji: "🍬", batchim: "ㅇ", syllables: 2, stage: 2 },
  { id: "가방", word: "가방", emoji: "👜", batchim: "ㅇ", syllables: 2, stage: 2 },
  { id: "호랑이", word: "호랑이", emoji: "🐯", batchim: "ㅇ", syllables: 3, stage: 2 },
  { id: "풍선", word: "풍선", emoji: "🎈", batchim: "ㅇ", syllables: 2, stage: 2 },

  // ============================================================
  // Stage 3 — 같은 소리 받침 (ㅅㅈㅊㅌㅍㅎ 등이 대표음으로 발음)
  // ============================================================
  { id: "옷", word: "옷", emoji: "👕", batchim: "ㅅ→ㄷ", syllables: 1, stage: 3, distractors: ["오", "온", "옹"] },
  { id: "빗", word: "빗", emoji: "🪮", batchim: "ㅅ→ㄷ", syllables: 1, stage: 3, distractors: ["비", "빙", "빔"] },
  { id: "젓가락", word: "젓가락", emoji: "🥢", batchim: "ㅅ→ㄷ", syllables: 3, stage: 3 },
  { id: "버섯", word: "버섯", emoji: "🍄", batchim: "ㅅ→ㄷ", syllables: 2, stage: 3 },
  { id: "햇빛", word: "햇빛", emoji: "☀️", batchim: "ㅅ→ㄷ", syllables: 2, stage: 3 },
  { id: "옷장", word: "옷장", emoji: "🚪", batchim: "ㅅ→ㄷ", syllables: 2, stage: 3 },
  { id: "낮", word: "낮", emoji: "☀️", batchim: "ㅈ→ㄷ", syllables: 1, stage: 3, distractors: ["나", "낙", "낭"] },
  { id: "낮잠", word: "낮잠", emoji: "💤", batchim: "ㅈ→ㄷ", syllables: 2, stage: 3 },
  { id: "꽃", word: "꽃", emoji: "🌸", batchim: "ㅊ→ㄷ", syllables: 1, stage: 3, distractors: ["꼬", "꽁", "꼴"] },
  { id: "빛", word: "빛", emoji: "💡", batchim: "ㅊ→ㄷ", syllables: 1, stage: 3, distractors: ["비", "빈", "빌"] },
  { id: "꽃밭", word: "꽃밭", emoji: "🌷", batchim: "ㅊ→ㄷ", syllables: 2, stage: 3 },
  { id: "달빛", word: "달빛", emoji: "🌙", batchim: "ㅊ→ㄷ", syllables: 2, stage: 3 },
  { id: "솥", word: "솥", emoji: "🍲", batchim: "ㅌ→ㄷ", syllables: 1, stage: 3, distractors: ["소", "솜", "송"] },
  { id: "끝", word: "끝", emoji: "🏁", batchim: "ㅌ→ㄷ", syllables: 1, stage: 3, distractors: ["끄", "끔", "끙"] },
  { id: "잎", word: "잎", emoji: "🍃", batchim: "ㅍ→ㅂ", syllables: 1, stage: 3, distractors: ["이", "임", "입"] },
  { id: "앞", word: "앞", emoji: "⬆️", batchim: "ㅍ→ㅂ", syllables: 1, stage: 3, distractors: ["아", "안", "악"] },
  { id: "옆", word: "옆", emoji: "↔️", batchim: "ㅍ→ㅂ", syllables: 1, stage: 3, distractors: ["여", "연", "역"] },
  { id: "숲", word: "숲", emoji: "🌲", batchim: "ㅍ→ㅂ", syllables: 1, stage: 3, distractors: ["수", "순", "숨"] },
  { id: "무릎", word: "무릎", emoji: "🦵", batchim: "ㅍ→ㅂ", syllables: 2, stage: 3 },
  { id: "부엌", word: "부엌", emoji: "🍳", batchim: "ㅋ→ㄱ", syllables: 2, stage: 3 },

  // ============================================================
  // Stage 4 — 겹받침 (어려운 받침)
  // ============================================================
  { id: "닭", word: "닭", emoji: "🐔", batchim: "ㄺ", syllables: 1, stage: 4, distractors: ["다", "달", "당"] },
  { id: "흙", word: "흙", emoji: "🟫", batchim: "ㄺ", syllables: 1, stage: 4, distractors: ["흐", "흑", "흥"] },
  { id: "맑다", word: "맑다", emoji: "☀️", batchim: "ㄺ", syllables: 2, stage: 4 },
  { id: "읽다", word: "읽다", emoji: "📖", batchim: "ㄺ", syllables: 2, stage: 4 },
  { id: "삶", word: "삶", emoji: "🌱", batchim: "ㄻ", syllables: 1, stage: 4, distractors: ["사", "산", "살"] },
  { id: "굶다", word: "굶다", emoji: "🥣", batchim: "ㄻ", syllables: 2, stage: 4 },
  { id: "넓다", word: "넓다", emoji: "↔️", batchim: "ㄼ", syllables: 2, stage: 4 },
  { id: "짧다", word: "짧다", emoji: "📏", batchim: "ㄼ", syllables: 2, stage: 4 },
  { id: "값", word: "값", emoji: "💰", batchim: "ㅄ", syllables: 1, stage: 4, distractors: ["가", "감", "각"] },
  { id: "없다", word: "없다", emoji: "🙅", batchim: "ㅄ", syllables: 2, stage: 4 },
  { id: "많다", word: "많다", emoji: "🔢", batchim: "ㄶ", syllables: 2, stage: 4 },
  { id: "앉다", word: "앉다", emoji: "🪑", batchim: "ㄵ", syllables: 2, stage: 4 },
  { id: "책상", word: "책상", emoji: "🪑", batchim: "ㄱ", syllables: 2, stage: 4 },
  { id: "책가방", word: "책가방", emoji: "🎒", batchim: "ㄱ", syllables: 3, stage: 4 },
  { id: "닭장", word: "닭장", emoji: "🐔", batchim: "ㄺ", syllables: 2, stage: 4 },
  { id: "괜찮아", word: "괜찮아", emoji: "👍", batchim: "ㄶ", syllables: 3, stage: 4 },
];

export function wordsByStage(stage: 1 | 2 | 3 | 4): Word[] {
  return WORDS.filter((w) => w.stage === stage);
}

export function wordsByBatchim(batchim: BatchimGroup): Word[] {
  return WORDS.filter((w) => w.batchim === batchim);
}

export function wordById(id: string): Word | undefined {
  return WORDS.find((w) => w.id === id);
}

/** 받침 그룹 → 표시명 + 대표 발음 + 상징 과일(밭 비유) */
export const BATCHIM_INFO: Record<BatchimGroup, { name: string; sound: string; emoji: string }> = {
  none: { name: "받침 없음", sound: "-", emoji: "🌱" },
  ㄱ: { name: "ㄱ 받침", sound: "윽", emoji: "🍎" },
  ㄴ: { name: "ㄴ 받침", sound: "은", emoji: "🥕" },
  ㄷ: { name: "ㄷ 받침", sound: "은(ㄷ)", emoji: "🍅" },
  ㄹ: { name: "ㄹ 받침", sound: "을", emoji: "🍠" },
  ㅁ: { name: "ㅁ 받침", sound: "음", emoji: "🍈" },
  ㅂ: { name: "ㅂ 받침", sound: "읍", emoji: "🍇" },
  ㅇ: { name: "ㅇ 받침", sound: "응", emoji: "🎃" },
  "ㅅ→ㄷ": { name: "ㅅ 받침", sound: "은(ㄷ 소리)", emoji: "🧅" },
  "ㅈ→ㄷ": { name: "ㅈ 받침", sound: "은(ㄷ 소리)", emoji: "🥔" },
  "ㅊ→ㄷ": { name: "ㅊ 받침", sound: "은(ㄷ 소리)", emoji: "🍑" },
  "ㅌ→ㄷ": { name: "ㅌ 받침", sound: "은(ㄷ 소리)", emoji: "🍒" },
  "ㅍ→ㅂ": { name: "ㅍ 받침", sound: "읍(ㅂ 소리)", emoji: "🍇" },
  "ㅋ→ㄱ": { name: "ㅋ 받침", sound: "윽(ㄱ 소리)", emoji: "🌽" },
  "ㄲ→ㄱ": { name: "ㄲ 받침", sound: "윽(ㄱ 소리)", emoji: "🍓" },
  "ㅆ→ㄷ": { name: "ㅆ 받침", sound: "은(ㄷ 소리)", emoji: "🥒" },
  "ㅎ": { name: "ㅎ 받침", sound: "은(ㄷ 소리)", emoji: "🍄" },
  "ㄺ": { name: "ㄺ 겹받침", sound: "윽(ㄱ 소리)", emoji: "🍉" },
  "ㄻ": { name: "ㄻ 겹받침", sound: "음(ㅁ 소리)", emoji: "🍈" },
  "ㄼ": { name: "ㄼ 겹받침", sound: "을(ㄹ 소리)", emoji: "🥕" },
  "ㅀ": { name: "ㅀ 겹받침", sound: "을(ㄹ 소리)", emoji: "🌾" },
  "ㅄ": { name: "ㅄ 겹받침", sound: "읍(ㅂ 소리)", emoji: "🫘" },
  "ㄵ": { name: "ㄵ 겹받침", sound: "은(ㄴ 소리)", emoji: "🥬" },
  "ㄶ": { name: "ㄶ 겹받침", sound: "은(ㄴ 소리)", emoji: "🌶️" },
};

export function poolStats() {
  const byStage: Record<number, number> = {};
  for (const w of WORDS) byStage[w.stage] = (byStage[w.stage] || 0) + 1;
  return { total: WORDS.length, byStage };
}
