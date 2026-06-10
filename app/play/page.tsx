"use client";

import { useEffect } from "react";
import { useGame } from "@/store/game";
import { GameSession } from "@/components/GameSession";
import { activeProfile } from "@/lib/progress";

export default function PlayPage() {
  const status = useGame((s) => s.status);
  const start = useGame((s) => s.start);

  useEffect(() => {
    // 메뉴를 거치지 않고 직접 들어온 경우 기본 세션 시작
    if (status === "idle") {
      start({ stage: activeProfile().unlockedStage, mode: "mix" });
    }
  }, [status, start]);

  return <GameSession />;
}
