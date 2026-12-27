"use client";

import { Button } from "@wheelshed/ui/button";
import { Check, Plus } from "lucide-react";
import { useState } from "react";

export default function ButtonDemo({ zh = false } = {}) {
  const [added, setAdded] = useState(false);
  return (
    <Button variant="solid" aria-pressed={added} onClick={() => setAdded(!added)}>
      {added ? <Check /> : <Plus />}
      {added ? (zh ? "已加入项目" : "Added to project") : zh ? "加入项目" : "Add to project"}
    </Button>
  );
}
