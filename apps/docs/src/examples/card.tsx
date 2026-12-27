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

export default function SettingsCard({ zh = false } = {}) {
  const [saved, setSaved] = useState(true);
  const [draft, setDraft] = useState(saved);
  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>{zh ? "通知设置" : "Notifications"}</CardTitle>
        <CardDescription>
          {zh ? "在预览中试用本地偏好设置。" : "Try a local preference in this preview."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <label className="flex items-center justify-between gap-3">
          {zh ? "每周摘要" : "Weekly digest"}
          <Switch checked={draft} onCheckedChange={setDraft} />
        </label>
      </CardContent>
      <CardFooter className="justify-end">
        <Button variant="ghost" disabled={saved === draft} onClick={() => setDraft(saved)}>
          {zh ? "取消" : "Cancel"}
        </Button>
        <Button variant="solid" disabled={saved === draft} onClick={() => setSaved(draft)}>
          {saved === draft ? (zh ? "已保存" : "Saved") : zh ? "保存" : "Save"}
        </Button>
      </CardFooter>
    </Card>
  );
}
