"use client";

import { Button, type ButtonProps } from "@wheelshed/ui/button";
import { Check, Plus } from "lucide-react";
import { useState } from "react";

export default function ButtonDemo({
  variant = "solid",
  size = "md",
  loading = false,
  disabled = false,
}: {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  loading?: boolean;
  disabled?: boolean;
} = {}) {
  const [added, setAdded] = useState(false);
  return (
    <Button
      variant={variant}
      size={size}
      loading={loading}
      disabled={disabled}
      aria-pressed={added}
      onClick={() => setAdded(!added)}
    >
      {added ? <Check /> : <Plus />}
      {added ? "已加入项目" : "加入项目"}
    </Button>
  );
}
