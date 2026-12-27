"use client";

import { Button } from "@wheelshed/ui/button";
import { ToastList, ToastProvider, ToastViewport, useToastManager } from "@wheelshed/ui/toast";
import { useState } from "react";

function ArchiveButton({ zh }: { zh: boolean }) {
  const [archived, setArchived] = useState(false);
  const toast = useToastManager();
  return (
    <Button
      onClick={() => {
        toast.close();
        setArchived(!archived);
        const id = toast.add({
          title: !archived
            ? zh
              ? "已归档项目"
              : "Project archived"
            : zh
              ? "已恢复项目"
              : "Project restored",
          type: "success",
          actionProps: {
            children: zh ? "撤销" : "Undo",
            onClick: () => {
              setArchived(archived);
              toast.close(id);
            },
          },
        });
      }}
    >
      {archived ? (zh ? "恢复项目" : "Restore project") : zh ? "归档项目" : "Archive project"}
    </Button>
  );
}

export default function ToastDemo({ zh = false } = {}) {
  return (
    <ToastProvider>
      <ArchiveButton zh={zh} />
      <ToastViewport>
        <ToastList closeLabel={zh ? "关闭" : "Dismiss"} />
      </ToastViewport>
    </ToastProvider>
  );
}
