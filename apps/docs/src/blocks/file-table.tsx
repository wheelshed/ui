"use client";

import { Button } from "@wheelshed/ui/button";
import { Checkbox } from "@wheelshed/ui/checkbox";
import { Input } from "@wheelshed/ui/input";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@wheelshed/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@wheelshed/ui/table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Download,
  FileCode2,
  FileImage,
  FileText,
  Search,
} from "lucide-react";
import { useState } from "react";

export interface ProjectFile {
  id: string;
  name: string;
  bytes: number;
  revision: string;
}

const sampleFiles: ProjectFile[] = [
  { id: "1", name: "Assembly.pdf", bytes: 1_486_200, revision: "C.03" },
  { id: "2", name: "Base plate.svg", bytes: 32_100, revision: "A.02" },
  { id: "3", name: "Cam profile.svg", bytes: 18_600, revision: "B.02" },
  { id: "4", name: "Exploded view.png", bytes: 2_710_000, revision: "C.01" },
  { id: "5", name: "Mounting guide.pdf", bytes: 345_800, revision: "A.01" },
  { id: "6", name: "Side elevation.png", bytes: 968_400, revision: "B.01" },
];

function extension(name: string) {
  const dot = name.lastIndexOf(".");
  return dot > 0 && dot < name.length - 1 ? name.slice(dot + 1).toUpperCase() : "—";
}

function formatSize(bytes: number) {
  if (bytes < 1000) return `${bytes} B`;
  if (bytes < 1_000_000) return `${(bytes / 1000).toFixed(1)} KB`;
  return `${(bytes / 1_000_000).toFixed(2)} MB`;
}

function csvField(text: string) {
  // Keep formula-like names as text when the CSV is opened in a spreadsheet.
  const value = /^\s*[=+@-]|^[\t\r\n]/.test(text) ? `'${text}` : text;
  return `"${value.replaceAll('"', '""')}"`;
}

function exportCsv(files: ProjectFile[]) {
  const rows = files.map(({ name, revision, bytes }) =>
    [csvField(name), csvField(revision), bytes].join(","),
  );
  const csv = ["Name,Revision,Bytes", ...rows].join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  link.download = "project-files.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export default function FileTable({
  files = sampleFiles,
  zh = false,
}: {
  files?: readonly ProjectFile[];
  zh?: boolean;
} = {}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [sort, setSort] = useState<{ key: "name" | "bytes"; asc: boolean }>({
    key: "name",
    asc: true,
  });

  const types = [
    { value: "", label: zh ? "全部格式" : "All types" },
    ...Array.from(new Set(files.map((file) => extension(file.name))))
      .sort()
      .map((value) => ({ value, label: value })),
  ];
  const term = query.trim().toLowerCase();
  const visible = files
    .filter(({ name }) => (!type || extension(name) === type) && name.toLowerCase().includes(term))
    .sort((a, b) => {
      const order =
        sort.key === "name"
          ? a.name.localeCompare(b.name, undefined, { numeric: true })
          : a.bytes - b.bytes;
      return sort.asc ? order : -order;
    });
  const selection = visible.filter((file) => selected.includes(file.id));
  const all = visible.length > 0 && selection.length === visible.length;
  const output = selection.length ? selection : visible;
  const total = output.reduce((sum, file) => sum + file.bytes, 0);

  function sortHeader(key: "name" | "bytes", label: string) {
    const active = sort.key === key;
    const Icon = active ? (sort.asc ? ArrowUp : ArrowDown) : ArrowUpDown;
    return (
      <TableHead
        className={key === "bytes" ? "w-24 text-end @sm:w-32" : "ps-1"}
        aria-sort={active ? (sort.asc ? "ascending" : "descending") : undefined}
      >
        <button
          type="button"
          className="ws-focus inline-flex h-8 cursor-pointer items-center gap-1 rounded-ws-sm hover:text-ws-ink"
          onClick={() => setSort({ key, asc: active ? !sort.asc : key === "name" })}
        >
          {label} <Icon size={13} />
        </button>
      </TableHead>
    );
  }

  return (
    <div className="@container w-full text-ws-ink">
      <div
        data-slot="file-table"
        className="overflow-hidden rounded-ws-md border border-ws-rule-tick bg-ws-surface-raised"
      >
        <div className="flex flex-wrap items-center gap-2 border-b border-ws-rule p-3 @md:p-4">
          <div className="relative min-w-28 flex-1 @md:max-w-72">
            <Search
              size={15}
              className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 text-ws-muted"
            />
            <Input
              type="search"
              className="ps-8"
              placeholder={zh ? "搜索" : "Search"}
              aria-label={zh ? "搜索文件" : "Search files"}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelected([]);
              }}
            />
          </div>
          <Select
            items={types}
            value={type}
            onValueChange={(value) => {
              setType(value ?? "");
              setSelected([]);
            }}
          >
            <SelectTrigger className="min-w-0 w-28" aria-label={zh ? "文件格式" : "File type"}>
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {types.map(({ label, value }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
          <Button
            variant="solid"
            className="w-full @md:ms-auto @md:w-auto"
            disabled={!output.length}
            onClick={() => exportCsv(output)}
          >
            <Download /> {zh ? "导出 CSV" : "Export CSV"}
            {selection.length ? ` (${selection.length})` : null}
          </Button>
        </div>
        <Table className="table-fixed" aria-label={zh ? "项目文件" : "Project files"}>
          <TableHeader>
            <TableRow className="bg-ws-surface">
              <TableHead className="w-11 text-center">
                <Checkbox
                  aria-label={zh ? "选择所有可见文件" : "Select all visible files"}
                  className="align-middle"
                  disabled={!visible.length}
                  checked={all}
                  indeterminate={selection.length > 0 && !all}
                  onCheckedChange={(checked) =>
                    setSelected(checked ? visible.map((file) => file.id) : [])
                  }
                />
              </TableHead>
              {sortHeader("name", zh ? "名称" : "Name")}
              <TableHead className="hidden w-28 @sm:table-cell">
                {zh ? "修订号" : "Revision"}
              </TableHead>
              {sortHeader("bytes", zh ? "大小" : "Size")}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map(({ id, name, revision, bytes }) => {
              const Icon =
                extension(name) === "SVG"
                  ? FileCode2
                  : extension(name) === "PNG"
                    ? FileImage
                    : FileText;
              const checked = selected.includes(id);
              return (
                <TableRow key={id} aria-selected={checked}>
                  <TableCell className="text-center">
                    <Checkbox
                      className="align-middle"
                      aria-label={zh ? `选择 ${name}` : `Select ${name}`}
                      checked={checked}
                      onCheckedChange={(next) =>
                        setSelected((ids) =>
                          next ? [...ids, id] : ids.filter((item) => item !== id),
                        )
                      }
                    />
                  </TableCell>
                  <TableCell className="ps-1">
                    <div className="flex items-center gap-2.5 font-medium">
                      <Icon
                        size={17}
                        strokeWidth={1.65}
                        className="hidden shrink-0 text-ws-muted @xs:block"
                      />
                      <span className="wrap-anywhere">{name}</span>
                    </div>
                    <span className="font-ws-mono text-xs text-ws-muted @sm:hidden">
                      {revision}
                    </span>
                  </TableCell>
                  <TableCell className="hidden font-ws-mono text-[13px] text-ws-muted @sm:table-cell">
                    {revision}
                  </TableCell>
                  <TableCell className="text-end font-ws-mono text-[13px] whitespace-nowrap tabular-nums">
                    {formatSize(bytes)}
                  </TableCell>
                </TableRow>
              );
            })}
            {!visible.length && (
              <TableRow>
                <TableCell colSpan={4} className="h-44 text-center text-ws-muted">
                  <p>{zh ? "没有符合条件的文件" : "No matching files"}</p>
                  {(query || type) && (
                    <Button
                      variant="link"
                      onClick={() => {
                        setQuery("");
                        setType("");
                        setSelected([]);
                      }}
                    >
                      {zh ? "清除筛选" : "Clear filters"}
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <div className="flex min-h-11 items-center justify-between gap-3 border-t border-ws-rule px-4 text-[13px] text-ws-muted tabular-nums">
          <span role="status">
            {selection.length
              ? zh
                ? `已选择 ${selection.length} 个文件`
                : `${selection.length} selected`
              : zh
                ? `共 ${visible.length} 个文件`
                : `${visible.length} ${visible.length === 1 ? "file" : "files"}`}
            <span aria-hidden className="mx-2">
              ·
            </span>
            {formatSize(total)}
          </span>
          {!!selection.length && (
            <Button size="sm" variant="link" className="px-0" onClick={() => setSelected([])}>
              {zh ? "取消选择" : "Deselect all"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
