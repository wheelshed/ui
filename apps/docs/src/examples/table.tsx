"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@wheelshed/ui/table";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useState } from "react";

const files = [
  { name: "Cover.svg", size: 24 },
  { name: "Icon.svg", size: 12 },
  { name: "Sheet.svg", size: 48 },
];

export default function FileTable({ zh = false } = {}) {
  const [ascending, setAscending] = useState(true);
  const sorted = [...files].sort((a, b) => (ascending ? a.size - b.size : b.size - a.size));
  const Icon = ascending ? ArrowUp : ArrowDown;
  return (
    <div className="w-full max-w-sm rounded-ws-md border border-ws-rule bg-ws-surface-raised">
      <Table aria-label={zh ? "文件" : "Files"}>
        <TableHeader>
          <TableRow>
            <TableHead>{zh ? "名称" : "Name"}</TableHead>
            <TableHead className="text-end" aria-sort={ascending ? "ascending" : "descending"}>
              <button
                type="button"
                onClick={() => setAscending(!ascending)}
                className="ws-focus inline-flex cursor-pointer items-center gap-1"
              >
                {zh ? "大小" : "Size"} <Icon size={13} />
              </button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map(({ name, size }) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell className="text-end tabular-nums">{size} KB</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
