"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useProgress } from "@/lib/useProgress";
import {
  activeProfile,
  checkPin,
  setPin,
  setSlowMode,
  getSlowMode,
  renameProfile,
  resetProfileProgress,
  weakBatchims,
} from "@/lib/progress";
import { BATCHIM_INFO, BatchimGroup } from "@/data/words";

export default function ParentPage() {
  const [authed, setAuthed] = useState(false);
  const [pin, setPinInput] = useState("");
  const [err, setErr] = useState(false);

  function submit() {
    if (checkPin(pin)) setAuthed(true);
    else {
      setErr(true);
      setPinInput("");
    }
  }

  if (!authed) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-5 px-8">
        <div className="text-6xl">🔒</div>
        <h1 className="text-2xl font-bold">엄마아빠 방</h1>
        <p className="text-center text-ink/60">비밀번호 4자리를 눌러주세요</p>
        <input
          value={pin}
          onChange={(e) => {
            setErr(false);
            setPinInput(e.target.value.replace(/\D/g, "").slice(0, 4));
          }}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          inputMode="numeric"
          type="password"
          placeholder="••••"
          className="w-44 rounded-chunk card-paper py-4 text-center text-3xl font-bold tracking-[0.5em] outline-none"
        />
        {err && <p className="font-bold text-peach">비밀번호가 달라요 (처음 값: 1234)</p>}
        <div className="flex gap-3">
          <Link href="/" className="btn-3d rounded-chunk card-paper px-6 py-3 font-bold shadow-pop">
            ← 돌아가기
          </Link>
          <button
            onClick={submit}
            className="btn-3d rounded-chunk bg-mint px-8 py-3 text-lg font-bold shadow-pop"
          >
            들어가기
          </button>
        </div>
      </main>
    );
  }

  return <ParentDashboard />;
}

function ParentDashboard() {
  const store = useProgress();
  const me = activeProfile();
  const [slow, setSlow] = useState(false);
  const [name, setName] = useState(me.name);
  const [newPin, setNewPin] = useState("");
  const [pinMsg, setPinMsg] = useState("");

  useEffect(() => {
    setSlow(getSlowMode());
  }, []);

  const total = me.totalCorrect + me.totalWrong;
  const acc = total ? Math.round((me.totalCorrect / total) * 100) : 0;
  const weak = weakBatchims(6);

  return (
    <main className="flex flex-1 flex-col gap-5 px-6 py-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">👪 학습 현황</h1>
        <Link href="/" className="btn-3d rounded-full card-paper px-4 py-2 font-bold shadow-pop">
          닫기 ✕
        </Link>
      </div>

      <div className="flex items-center gap-3 rounded-chunk card-paper p-4 shadow-pop">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-butter text-3xl">
          {me.emoji}
        </span>
        <div>
          <div className="text-xl font-bold">{me.name}</div>
          <div className="text-sm text-ink/60">
            지금 {me.unlockedStage}단계까지 열림
          </div>
        </div>
      </div>

      {/* 요약 통계 */}
      <div className="grid grid-cols-2 gap-3">
        <Stat label="모은 별" value={`⭐ ${me.stars}`} />
        <Stat label="정답률" value={`${acc}%`} />
        <Stat label="푼 문제" value={`${total}개`} />
        <Stat label="놀이 횟수" value={`${me.sessionsDone}번`} />
        <Stat label="최고 콤보" value={`🔥 ${me.bestCombo}`} />
        <Stat label="맞은 개수" value={`${me.totalCorrect}개`} />
      </div>

      {/* 약점 받침 */}
      <section>
        <h2 className="mb-2 text-lg font-bold">더 연습하면 좋은 받침</h2>
        {weak.length === 0 ? (
          <p className="rounded-chunk card-paper p-4 text-ink/60">
            아직 데이터가 적어요. 조금 더 놀면 약한 받침을 알려드려요.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {weak.map((w) => {
              const info = BATCHIM_INFO[w.batchim as BatchimGroup];
              const rate = Math.round(w.rate * 100);
              return (
                <div
                  key={w.batchim}
                  className="flex items-center gap-3 rounded-chunk card-paper px-4 py-3 shadow-pop"
                >
                  <span className="glyph text-3xl font-bold">{w.batchim}</span>
                  <div className="flex-1">
                    <div className="font-bold">{info?.name ?? w.batchim}</div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-ink/10">
                      <div
                        className="h-full rounded-full bg-peach"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-bold text-peach">틀림 {rate}%</span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 설정 */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-bold">설정</h2>

        <label className="flex items-center justify-between rounded-chunk card-paper px-4 py-3 shadow-pop">
          <span className="font-bold">🐢 천천히 또박또박 읽기</span>
          <input
            type="checkbox"
            checked={slow}
            onChange={(e) => {
              setSlow(e.target.checked);
              setSlowMode(e.target.checked);
            }}
            className="h-6 w-6 accent-[var(--mint)]"
          />
        </label>

        <div className="rounded-chunk card-paper px-4 py-3 shadow-pop">
          <div className="mb-2 font-bold">아이 이름</div>
          <div className="flex gap-2">
            <input
              value={name}
              maxLength={6}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 rounded-xl bg-paper px-3 py-2 text-lg font-bold outline-none"
            />
            <button
              onClick={() => renameProfile(me.id, name)}
              className="btn-3d rounded-xl bg-sky px-4 py-2 font-bold text-white shadow-pop"
            >
              저장
            </button>
          </div>
        </div>

        <div className="rounded-chunk card-paper px-4 py-3 shadow-pop">
          <div className="mb-2 font-bold">비밀번호 바꾸기 (숫자 4자리)</div>
          <div className="flex gap-2">
            <input
              value={newPin}
              inputMode="numeric"
              onChange={(e) => setNewPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="새 비밀번호"
              className="flex-1 rounded-xl bg-paper px-3 py-2 text-lg font-bold tracking-widest outline-none"
            />
            <button
              onClick={() => {
                if (/^\d{4}$/.test(newPin)) {
                  setPin(newPin);
                  setNewPin("");
                  setPinMsg("바뀌었어요");
                } else setPinMsg("4자리 숫자를 넣어주세요");
              }}
              className="btn-3d rounded-xl bg-sky px-4 py-2 font-bold text-white shadow-pop"
            >
              변경
            </button>
          </div>
          {pinMsg && <p className="mt-1 text-sm text-ink/60">{pinMsg}</p>}
        </div>

        <button
          onClick={() => {
            if (confirm(`${me.name}의 기록을 모두 지울까요?`)) {
              resetProfileProgress(me.id);
            }
          }}
          className="btn-3d rounded-chunk border-2 border-peach bg-peach/20 px-4 py-3 font-bold text-peach shadow-pop"
        >
          이 아이 기록 초기화
        </button>
      </section>

      <p className="pb-4 text-center text-xs text-ink/40">
        모든 기록은 이 기기 안에만 저장돼요. 서버 전송·로그인 없음. (프로필 {store.profiles.length}명)
      </p>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-chunk card-paper px-4 py-3 text-center shadow-pop">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-ink/60">{label}</div>
    </div>
  );
}
