"use client";

import { Button } from "@wheelshed/ui/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@wheelshed/ui/dialog";
import { Field, FieldLabel } from "@wheelshed/ui/field";
import { Input } from "@wheelshed/ui/input";
import { Pencil } from "lucide-react";
import { useState } from "react";

export default function RenameProject() {
  const [name, setName] = useState("Atlas");
  const [draft, setDraft] = useState(name);
  const [open, setOpen] = useState(false);
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(name);
        setOpen(next);
      }}
    >
      <DialogTrigger render={<Button className="max-w-full" />}>
        <Pencil />
        <span className="truncate">重命名 {name}</span>
      </DialogTrigger>
      <DialogPopup closeLabel="关闭">
        <DialogHeader>
          <DialogTitle>重命名项目</DialogTitle>
          <DialogDescription>新名称仅用于本次预览。</DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!draft.trim()) return;
            setName(draft.trim());
            setOpen(false);
          }}
        >
          <Field>
            <FieldLabel>项目名称</FieldLabel>
            <Input required maxLength={60} value={draft} onValueChange={setDraft} />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button />}>取消</DialogClose>
            <Button type="submit" variant="solid" disabled={!draft.trim()}>
              保存
            </Button>
          </DialogFooter>
        </form>
      </DialogPopup>
    </Dialog>
  );
}
