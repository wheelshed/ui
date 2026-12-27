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

export default function RenameProject({ zh = false } = {}) {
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
        <span className="truncate">
          {zh ? "重命名" : "Rename"} {name}
        </span>
      </DialogTrigger>
      <DialogPopup closeLabel={zh ? "关闭" : "Close"}>
        <DialogHeader>
          <DialogTitle>{zh ? "重命名项目" : "Rename project"}</DialogTitle>
          <DialogDescription>
            {zh ? "新名称仅用于本次预览。" : "Changes apply to this preview only."}
          </DialogDescription>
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
            <FieldLabel>{zh ? "项目名称" : "Project name"}</FieldLabel>
            <Input required maxLength={60} value={draft} onValueChange={setDraft} />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button />}>{zh ? "取消" : "Cancel"}</DialogClose>
            <Button type="submit" variant="solid" disabled={!draft.trim()}>
              {zh ? "保存" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogPopup>
    </Dialog>
  );
}
