"use client";

import { Button } from "@wheelshed/ui/button";
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@wheelshed/ui/menu";
import { useState } from "react";

export default function QualityMenu({ zh = false } = {}) {
  const [quality, setQuality] = useState("1080p");
  return (
    <Menu>
      <MenuTrigger render={<Button />}>
        {zh ? "画质" : "Quality"} · {quality}
      </MenuTrigger>
      <MenuPopup>
        <MenuSubmenuRoot>
          <MenuSubmenuTrigger>{zh ? "分辨率" : "Resolution"}</MenuSubmenuTrigger>
          <MenuPopup side="right">
            <MenuRadioGroup value={quality} onValueChange={setQuality}>
              {["720p", "1080p", "2160p"].map((item) => (
                <MenuRadioItem value={item} key={item}>
                  {item}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuPopup>
        </MenuSubmenuRoot>
      </MenuPopup>
    </Menu>
  );
}
