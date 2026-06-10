"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-6 py-8">
      <Link href="/" className="text-base font-bold text-ink/50">
        ← 홈으로
      </Link>
      <h1 className="text-3xl font-bold">받침 동화나라 🦊</h1>
      <p className="text-lg text-ink/70">
        초등학교 1학년 아이가 <b>받침 있는 한글</b>을 듣고·보고·직접 끼워보며
        자연스럽게 익히는 동화책 게임이에요.
      </p>

      <Section title="세 가지 놀이">
        <Item emoji="👂" title="듣고 고르기">
          소리를 듣고 맞는 글자를 골라요. (곰 / 공 / 곡 헷갈리기 연습)
        </Item>
        <Item emoji="🧩" title="받침 끼우기">
          밑글자에 받침을 직접 끼워 글자를 완성해요. “고 + ㅁ = 곰!”
          받침이 글자를 어떻게 바꾸는지 손으로 배워요.
        </Item>
        <Item emoji="🔔" title="받침 소리 찾기">
          “옷”의 받침은 무슨 소리? ㄷ! 같은 소리 받침(7종성)을 익혀요.
        </Item>
      </Section>

      <Section title="단계">
        <ul className="list-disc space-y-1 pl-6 text-ink/70">
          <li><b>1단계</b> — 받침 없는 글자 (사과, 우유)</li>
          <li><b>2단계</b> — 받침 7형제 ㄱㄴㄷㄹㅁㅂㅇ (곰, 별, 집)</li>
          <li><b>3단계</b> — 숨은 받침 소리 (옷, 꽃, 잎, 앞)</li>
          <li><b>4단계</b> — 어려운 겹받침 (닭, 흙, 값)</li>
        </ul>
        <p className="mt-2 text-sm text-ink/60">
          한 단계를 잘 풀면 다음 단계가 저절로 열려요.
        </p>
      </Section>

      <Section title="좋은 점">
        <ul className="list-disc space-y-1 pl-6 text-ink/70">
          <li>아이 이름을 부르며 칭찬해요 (서준아 / 민지야 자동)</li>
          <li>틀린 받침을 자동으로 기억해 더 자주 연습시켜요</li>
          <li>별·콤보·종이가루로 재미있게</li>
          <li>엄마아빠 방에서 정답률·약점 받침 확인</li>
          <li>로그인 없이 바로 시작 · 모든 기록은 기기 안에만 저장</li>
        </ul>
      </Section>

      <p className="mt-6 pb-6 text-center text-sm text-ink/40">
        Fable Edition · 글 못 읽어도 여우 호호가 다 읽어줘요 🔊
      </p>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-2">
      <h2 className="mb-2 text-xl font-bold">{title}</h2>
      <div className="flex flex-col gap-2">{children}</div>
    </section>
  );
}

function Item({ emoji, title, children }: { emoji: string; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-chunk card-paper p-4 shadow-pop">
      <div className="text-lg font-bold">
        {emoji} {title}
      </div>
      <p className="mt-1 text-ink/70">{children}</p>
    </div>
  );
}
