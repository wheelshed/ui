import { Button } from "@wheelshed/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from "@wheelshed/ui/drawer";

export default function BottomDrawer() {
  return (
    <Drawer swipeDirection="down">
      <DrawerTrigger render={<Button />}>查看详情</DrawerTrigger>
      <DrawerPopup side="bottom" showClose={false}>
        <DrawerTitle>Atlas.svg</DrawerTitle>
        <DrawerDescription>SVG · 1920 × 1080 · 14 KB</DrawerDescription>
        <DrawerClose className="mt-5" render={<Button />}>
          关闭
        </DrawerClose>
      </DrawerPopup>
    </Drawer>
  );
}
