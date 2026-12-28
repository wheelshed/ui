"use client";

import { Button, type ButtonProps } from "@wheelshed/ui/button";
import { Check, Plus } from "lucide-react";
import { useState } from "react";

export default function ButtonDemo({
  variant = "solid",
  size = "md",
  loading = false,
  disabled = false,
  zh = false,
}: {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  loading?: boolean;
  disabled?: boolean;
  zh?: boolean;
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
      {added ? (zh ? "已加入项目" : "Added to project") : zh ? "加入项目" : "Add to project"}
    </Button>
  );
}
