"use client";

import { Button } from "@wheelshed/ui/button";
import { Menu, MenuCheckboxItem, MenuItem, MenuPopup, MenuTrigger } from "@wheelshed/ui/menu";
import { Menubar } from "@wheelshed/ui/menubar";
import { useState } from "react";

export default function EditorMenu() {
  const [files, setFiles] = useState(1);
  const [show, setShow] = useState(true);
  return (
    <div className="grid justify-items-center gap-3">
      <Menubar aria-label="编辑器">
        <Menu>
          <MenuTrigger render={<Button variant="ghost" size="sm" />}>文件</MenuTrigger>
          <MenuPopup>
            <MenuItem onClick={() => setFiles(files + 1)}>新建文件</MenuItem>
            <MenuItem disabled={!files} onClick={() => setFiles(files - 1)}>
              关闭文件
            </MenuItem>
          </MenuPopup>
        </Menu>
        <Menu>
          <MenuTrigger render={<Button variant="ghost" size="sm" />}>视图</MenuTrigger>
          <MenuPopup>
            <MenuCheckboxItem checked={show} onCheckedChange={setShow}>
              显示数量
            </MenuCheckboxItem>
          </MenuPopup>
        </Menu>
      </Menubar>
      <output className="h-5 text-sm text-ws-muted">{show && `已打开文件 ${files}`}</output>
    </div>
  );
}
