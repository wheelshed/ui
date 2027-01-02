import { useEffect, useState } from "react";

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
      // 禁用本地存储时，当前标签页仍可正常工作。
    }
  }, [key, value]);
  return [value, setValue] as const;
}
