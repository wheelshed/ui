"use client";

import { Button } from "@wheelshed/ui/button";
import { ToastList, ToastProvider, ToastViewport, useToastManager } from "@wheelshed/ui/toast";
import { useState } from "react";

function ArchiveButton() {
  const [archived, setArchived] = useState(false);
  const toast = useToastManager();
  return (
    <Button
      onClick={() => {
        toast.close();
        setArchived(!archived);
        const id = toast.add({
          title: !archived ? "已归档项目" : "已恢复项目",
          type: "success",
          actionProps: {
            children: "撤销",
            onClick: () => {
              setArchived(archived);
              toast.close(id);
            },
          },
        });
      }}
    >
      {archived ? "恢复项目" : "归档项目"}
    </Button>
  );
}

export default function ToastDemo() {
  return (
    <ToastProvider>
      <ArchiveButton />
      <ToastViewport>
        <ToastList closeLabel="关闭" />
      </ToastViewport>
    </ToastProvider>
  );
}
