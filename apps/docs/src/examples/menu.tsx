"use client";

import { Button } from "@wheelshed/ui/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from "@wheelshed/ui/menu";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function ViewMenu() {
  const [grid, setGrid] = useState(true);
  const [guides, setGuides] = useState(false);
  return (
    <Menu>
      <MenuTrigger render={<Button dot={grid || guides ? "active" : "idle"} />}>
        视图选项
        <ChevronDown />
      </MenuTrigger>
      <MenuPopup align="start">
        <MenuGroup>
          <MenuGroupLabel>显示</MenuGroupLabel>
          <MenuCheckboxItem checked={grid} onCheckedChange={setGrid} closeOnClick={false}>
            网格
          </MenuCheckboxItem>
          <MenuCheckboxItem checked={guides} onCheckedChange={setGuides} closeOnClick={false}>
            参考线
          </MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem
          onClick={() => {
            setGrid(false);
            setGuides(false);
          }}
        >
          全部隐藏
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}
