"use client";

import { Button } from "@wheelshed/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@wheelshed/ui/card";
import { Switch } from "@wheelshed/ui/switch";
import { useState } from "react";

export default function SettingsCard() {
  const [saved, setSaved] = useState(true);
  const [draft, setDraft] = useState(saved);
  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>通知设置</CardTitle>
        <CardDescription>在预览中试用本地偏好设置。</CardDescription>
      </CardHeader>
      <CardContent>
        <label className="flex items-center justify-between gap-3">
          每周摘要
          <Switch checked={draft} onCheckedChange={setDraft} />
        </label>
      </CardContent>
      <CardFooter className="justify-end">
        <Button variant="ghost" disabled={saved === draft} onClick={() => setDraft(saved)}>
          取消
        </Button>
        <Button variant="solid" disabled={saved === draft} onClick={() => setSaved(draft)}>
          {saved === draft ? "已保存" : "保存"}
        </Button>
      </CardFooter>
    </Card>
  );
}
