import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@wheelshed/ui/autocomplete";
import { Dialog, DialogClose, DialogPopup, DialogTitle } from "@wheelshed/ui/dialog";
import { Kbd } from "@wheelshed/ui/kbd";
import { ArrowDown, ArrowUp, CornerDownLeft, Search } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { type SearchResult, searchDocs } from "../docs/registry";
import { navigate } from "../docs/router";

export function CommandSearch({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchDocs(query), [query]);
  const title = "搜索文档与组件";
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(next) => {
        if (!next) setQuery("");
      }}
    >
      <DialogPopup
        showClose={false}
        className="mt-[min(14dvh,8rem)] max-h-[calc(86dvh-2rem)] max-w-xl self-start overflow-auto p-0 sm:p-0 motion-reduce:transition-none"
        initialFocus={input}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <Autocomplete<SearchResult>
          inline
          open
          autoHighlight="always"
          filteredItems={results}
          itemToStringValue={(item) => item.title}
          value={query}
          onValueChange={setQuery}
        >
          <div className="flex h-14 items-center gap-3 border-b border-ws-rule px-4">
            <Search className="size-[18px] shrink-0 text-ws-muted" />
            <AutocompleteInput
              ref={input}
              aria-label={title}
              placeholder={`${title}…`}
              className="h-full sm:text-[15px]"
            />
            <DialogClose aria-label="关闭搜索 (Esc)" className="ws-focus cursor-pointer">
              <Kbd>Esc</Kbd>
            </DialogClose>
          </div>
          <AutocompleteEmpty className="p-8 empty:hidden">
            没有找到匹配项，试试组件中文名或英文名。
          </AutocompleteEmpty>
          <AutocompleteList className="max-h-[min(52dvh,410px)] scroll-py-1.5 p-1.5 empty:hidden">
            {(item: SearchResult) => (
              <AutocompleteItem
                key={item.href}
                value={item}
                className="group min-h-10 justify-between gap-3 px-3"
                onClick={() => {
                  onOpenChange(false);
                  navigate(item.href);
                }}
              >
                <span className="truncate">{item.title}</span>
                <span className="flex shrink-0 items-center gap-2 text-xs text-ws-muted">
                  {item.section}
                  <CornerDownLeft className="invisible size-3.5 group-data-highlighted:visible" />
                </span>
              </AutocompleteItem>
            )}
          </AutocompleteList>
          <div className="hidden items-center gap-1.5 border-t border-ws-rule bg-ws-bg px-4 py-2.5 text-xs text-ws-muted sm:flex">
            <Kbd>
              <ArrowUp />
            </Kbd>
            <Kbd>
              <ArrowDown />
            </Kbd>
            移动
            <Kbd className="ms-3">
              <CornerDownLeft />
            </Kbd>
            打开
          </div>
        </Autocomplete>
      </DialogPopup>
    </Dialog>
  );
}
