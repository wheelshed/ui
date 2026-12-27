"use client";

import { Button } from "@wheelshed/ui/button";
import { Menu, MenuCheckboxItem, MenuItem, MenuPopup, MenuTrigger } from "@wheelshed/ui/menu";
import { Menubar } from "@wheelshed/ui/menubar";
import { useState } from "react";

export default function EditorMenu({ zh = false } = {}) {
  const [files, setFiles] = useState(1);
  const [show, setShow] = useState(true);
  return (
    <div className="grid justify-items-center gap-3">
      <Menubar aria-label={zh ? "编辑器" : "Editor"}>
        <Menu>
          <MenuTrigger render={<Button variant="ghost" size="sm" />}>
            {zh ? "文件" : "File"}
          </MenuTrigger>
          <MenuPopup>
            <MenuItem onClick={() => setFiles(files + 1)}>{zh ? "新建文件" : "New file"}</MenuItem>
            <MenuItem disabled={!files} onClick={() => setFiles(files - 1)}>
              {zh ? "关闭文件" : "Close file"}
            </MenuItem>
          </MenuPopup>
        </Menu>
        <Menu>
          <MenuTrigger render={<Button variant="ghost" size="sm" />}>
            {zh ? "视图" : "View"}
          </MenuTrigger>
          <MenuPopup>
            <MenuCheckboxItem checked={show} onCheckedChange={setShow}>
              {zh ? "显示数量" : "Show count"}
            </MenuCheckboxItem>
          </MenuPopup>
        </Menu>
      </Menubar>
      <output className="h-5 text-sm text-ws-muted">
        {show && (zh ? "已打开文件 " : "Open files ") + files}
      </output>
    </div>
  );
}
