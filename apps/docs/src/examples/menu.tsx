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

export default function ViewMenu({ zh = false } = {}) {
  const [grid, setGrid] = useState(true);
  const [guides, setGuides] = useState(false);
  return (
    <Menu>
      <MenuTrigger render={<Button dot={grid || guides ? "active" : "idle"} />}>
        {zh ? "视图选项" : "View options"}
        <ChevronDown />
      </MenuTrigger>
      <MenuPopup align="start">
        <MenuGroup>
          <MenuGroupLabel>{zh ? "显示" : "Show"}</MenuGroupLabel>
          <MenuCheckboxItem checked={grid} onCheckedChange={setGrid} closeOnClick={false}>
            {zh ? "网格" : "Grid"}
          </MenuCheckboxItem>
          <MenuCheckboxItem checked={guides} onCheckedChange={setGuides} closeOnClick={false}>
            {zh ? "参考线" : "Guides"}
          </MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem
          onClick={() => {
            setGrid(false);
            setGuides(false);
          }}
        >
          {zh ? "全部隐藏" : "Hide all"}
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}
