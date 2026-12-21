"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { Dispatch, SetStateAction } from "react";

const changeEvent = "mana-mart:storage";
const memory = new Map<string, string>();
const serverSnapshot = () => null;

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(changeEvent, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(changeEvent, listener);
  };
}

function getSnapshot(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memory.get(key) ?? null;
  }
}

// The server and initial hydration both use the empty snapshot. React then
// reads browser storage without mismatching pre-rendered HTML or erasing it.
export function usePersistedState<T>(
  key: string,
  fallback: T,
  validate: (value: unknown) => T,
): readonly [T, Dispatch<SetStateAction<T>>] {
  const snapshot = useCallback(() => getSnapshot(key), [key]);
  const stored = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const decode = useCallback(
    (raw: string | null): T => {
      if (raw === null) return fallback;
      try {
        return validate(JSON.parse(raw));
      } catch {
        return fallback;
      }
    },
    [fallback, validate],
  );
  const value = useMemo(() => decode(stored), [stored, decode]);

  const setValue = useCallback<Dispatch<SetStateAction<T>>>(
    (update) => {
      const current = decode(getSnapshot(key));
      const next =
        typeof update === "function"
          ? (update as (previous: T) => T)(current)
          : update;
      const raw = JSON.stringify(next);
      memory.set(key, raw);
      try {
        window.localStorage.setItem(key, raw);
      } catch {
        /* The demo remains usable in memory if browser storage is blocked. */
      }
      window.dispatchEvent(new Event(changeEvent));
    },
    [decode, key],
  );

  return [value, setValue];
}
