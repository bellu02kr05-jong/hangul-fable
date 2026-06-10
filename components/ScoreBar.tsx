"use client";

import { motion, AnimatePresence } from "framer-motion";

// 상단 HUD: 진행도(몇 번째 / 전체), 별 개수, 콤보 불꽃
export function ScoreBar({
  index,
  total,
  stars,
  combo,
  onQuit,
}: {
  index: number;
  total: number;
  stars: number;
  combo: number;
  onQuit: () => void;
}) {
  return (
    <div className="flex items-center gap-2 px-4 pt-4">
      <button
        onClick={onQuit}
        aria-label="그만하기"
        className="btn-3d grid h-11 w-11 shrink-0 place-items-center rounded-full card-paper text-xl shadow-pop"
      >
        🏠
      </button>

      {/* 진행 막대 */}
      <div className="relative h-5 flex-1 overflow-hidden rounded-full bg-[rgba(74,53,38,0.10)]">
        <motion.div
          className="h-full rounded-full bg-mint"
          initial={false}
          animate={{ width: `${(index / Math.max(1, total)) * 100}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        />
        <span className="absolute inset-0 grid place-items-center text-sm font-bold text-ink">
          {Math.min(index + 1, total)} / {total}
        </span>
      </div>

      {/* 별 */}
      <div className="flex h-11 items-center gap-1 rounded-full card-paper px-3 shadow-pop">
        <span className="text-xl">⭐</span>
        <span className="min-w-[1.5ch] text-lg font-bold">{stars}</span>
      </div>

      {/* 콤보 */}
      <AnimatePresence>
        {combo >= 2 && (
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            className="flex h-11 items-center gap-1 rounded-full bg-peach px-3 shadow-pop"
          >
            <span className="text-xl">🔥</span>
            <span className="text-lg font-bold text-white">{combo}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
