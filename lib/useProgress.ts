"use client";

import { useSyncExternalStore } from "react";
import { subscribe, getSnapshot, Store } from "./progress";

/** progress 스토어를 React 에서 구독 (변경 시 리렌더) */
export function useProgress(): Store {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
