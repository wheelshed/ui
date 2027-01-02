"use client";

import { Button } from "@wheelshed/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from "@wheelshed/ui/drawer";
import { Switch } from "@wheelshed/ui/switch";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";

export default function Preferences() {
  const [guides, setGuides] = useState(true);
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger render={<Button />}>
        <SlidersHorizontal />
        偏好设置
      </DrawerTrigger>
      <DrawerPopup side="right" closeLabel="关闭">
        <DrawerTitle>偏好设置</DrawerTitle>
        <DrawerDescription>设置将保留到你离开本页。</DrawerDescription>
        <label className="my-6 flex items-center justify-between text-sm">
          显示参考线
          <Switch checked={guides} onCheckedChange={setGuides} />
        </label>
        <DrawerClose className="mt-auto" render={<Button variant="solid" />}>
          完成
        </DrawerClose>
      </DrawerPopup>
    </Drawer>
  );
}
