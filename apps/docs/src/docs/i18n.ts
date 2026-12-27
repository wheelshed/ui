import { useEffect, useState } from "react";

export type Locale = "zh" | "en";
export interface BiText {
  zh: string;
  en: string;
}

export function usePreference<T extends string>(key: string, options: readonly T[], fallback: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return options.find((option) => option === saved) ?? fallback;
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The current tab still works when storage is disabled.
    }
  }, [key, value]);
  return [value, setValue] as const;
}
