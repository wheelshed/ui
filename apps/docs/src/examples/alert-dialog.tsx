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

export default function DeleteDraft() {
  const [deleted, setDeleted] = useState(false);
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
      <output>{deleted ? "草稿已删除" : "Proposal.md"}</output>
      {deleted ? (
        <Button onClick={() => setDeleted(false)}>恢复草稿</Button>
      ) : (
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="danger" />}>删除草稿</AlertDialogTrigger>
          <AlertDialogPopup>
            <AlertDialogTitle>删除这份草稿？</AlertDialogTitle>
            <AlertDialogDescription>将从当前示例中移除 Proposal.md。</AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogClose render={<Button />}>取消</AlertDialogClose>
              <AlertDialogClose
                render={<Button variant="destructive" />}
                onClick={() => setDeleted(true)}
              >
                删除
              </AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogPopup>
        </AlertDialog>
      )}
    </div>
  );
}
