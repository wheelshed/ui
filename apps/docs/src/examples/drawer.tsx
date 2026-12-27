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

export default function Preferences({ zh = false } = {}) {
  const [guides, setGuides] = useState(true);
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger render={<Button />}>
        <SlidersHorizontal />
        {zh ? "偏好设置" : "Preferences"}
      </DrawerTrigger>
      <DrawerPopup side="right" closeLabel={zh ? "关闭" : "Close"}>
        <DrawerTitle>{zh ? "偏好设置" : "Preferences"}</DrawerTitle>
        <DrawerDescription>
          {zh ? "设置将保留到你离开本页。" : "Settings last until you leave this page."}
        </DrawerDescription>
        <label className="my-6 flex items-center justify-between text-sm">
          {zh ? "显示参考线" : "Show guides"}
          <Switch checked={guides} onCheckedChange={setGuides} />
        </label>
        <DrawerClose className="mt-auto" render={<Button variant="solid" />}>
          {zh ? "完成" : "Done"}
        </DrawerClose>
      </DrawerPopup>
    </Drawer>
  );
}
