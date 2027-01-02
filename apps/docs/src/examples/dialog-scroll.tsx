import { Button } from "@wheelshed/ui/button";
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@wheelshed/ui/dialog";

export default function LongDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>查看任务队列</DialogTrigger>
      <DialogPopup showClose={false}>
        <DialogTitle>导出队列</DialogTitle>
        <ol className="mt-4 max-h-[45dvh] divide-y divide-ws-rule overflow-auto overscroll-contain rounded-ws-sm border border-ws-rule text-sm">
          {Array.from({ length: 30 }, (_, i) => (
            <li key={i} className="px-3 py-2">
              Frame-{String(i + 1).padStart(2, "0")}.svg
            </li>
          ))}
        </ol>
        <DialogFooter>
          <DialogClose render={<Button />}>关闭</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
