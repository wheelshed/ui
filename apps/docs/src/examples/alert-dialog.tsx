"use client";

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@wheelshed/ui/alert-dialog";
import { Button } from "@wheelshed/ui/button";
import { useState } from "react";

export default function DeleteDraft({ zh = false } = {}) {
  const [deleted, setDeleted] = useState(false);
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
      <output>{deleted ? (zh ? "草稿已删除" : "Draft deleted") : "Proposal.md"}</output>
      {deleted ? (
        <Button onClick={() => setDeleted(false)}>{zh ? "恢复草稿" : "Restore draft"}</Button>
      ) : (
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="danger" />}>
            {zh ? "删除草稿" : "Delete draft"}
          </AlertDialogTrigger>
          <AlertDialogPopup>
            <AlertDialogTitle>{zh ? "删除这份草稿？" : "Delete this draft?"}</AlertDialogTitle>
            <AlertDialogDescription>
              {zh
                ? "将从当前示例中移除 Proposal.md。"
                : "This removes Proposal.md from this example."}
            </AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogClose render={<Button />}>{zh ? "取消" : "Cancel"}</AlertDialogClose>
              <AlertDialogClose
                render={<Button variant="destructive" />}
                onClick={() => setDeleted(true)}
              >
                {zh ? "删除" : "Delete"}
              </AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogPopup>
        </AlertDialog>
      )}
    </div>
  );
}
