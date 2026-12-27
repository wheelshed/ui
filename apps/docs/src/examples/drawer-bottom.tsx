import { Button } from "@wheelshed/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from "@wheelshed/ui/drawer";

export default function BottomDrawer({ zh = false } = {}) {
  return (
    <Drawer swipeDirection="down">
      <DrawerTrigger render={<Button />}>{zh ? "查看详情" : "View details"}</DrawerTrigger>
      <DrawerPopup side="bottom" showClose={false}>
        <DrawerTitle>Atlas.svg</DrawerTitle>
        <DrawerDescription>SVG · 1920 × 1080 · 14 KB</DrawerDescription>
        <DrawerClose className="mt-5" render={<Button />}>
          {zh ? "关闭" : "Close"}
        </DrawerClose>
      </DrawerPopup>
    </Drawer>
  );
}
