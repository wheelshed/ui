"use client";

import { Button } from "@wheelshed/ui/button";
import { useEffect, useState } from "react";

export default function LoadingButton() {
  const [pending, setPending] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => {
      setCount((n) => n + 1);
      setPending(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [pending]);

  return (
    <div className="flex items-center gap-3">
      <Button loading={pending} variant="solid" onClick={() => setPending(true)}>
        模拟提交
      </Button>
      <output className="text-sm text-ws-muted">提交次数 · {count}</output>
    </div>
  );
}
