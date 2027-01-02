import { Button } from "@wheelshed/ui/button";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@wheelshed/ui/tabs";
import { ChevronDown, LayoutGrid, Search, Terminal, X } from "lucide-react";
import { useRef } from "react";
import { CATALOG } from "../docs/catalog";
import { type Collection, collectionHref, hasMatch, readCollection } from "../docs/collection";
import { SECTIONS } from "../docs/registry";
import { navigate } from "../docs/router";
import { ComponentGrid } from "./component-grid";
import { Footer } from "./navigation";
import { PartPicker } from "./part-picker";

export default function Catalog() {
  const input = useRef<HTMLInputElement>(null);
  const state = readCollection(location.search);
  const { group, query, install, selected } = state;
  const filtered = CATALOG.filter((entry) => hasMatch(entry, query));
  const result = group ? filtered.filter((entry) => entry.group === group) : filtered;
  const sections = [{ id: "", title: "全部" }, ...SECTIONS].map(({ id, title }) => ({
    id,
    title,
    count: id ? filtered.filter((entry) => entry.group === id).length : filtered.length,
  }));
  function update(patch: Partial<Collection>) {
    navigate(collectionHref({ ...state, ...patch }), { replace: true });
  }
  function selectGroup(id: string) {
    update({ group: id });
    if (input.current && input.current.getBoundingClientRect().top < 0)
      window.scrollTo({ top: 0, behavior: "instant" });
  }
  const empty = (
    <div className="catalogue-empty">
      <p role="status">没有符合条件的组件。</p>
      <Button
        onClick={() => {
          update({ group: "", query: "" });
          input.current?.focus();
        }}
      >
        清除筛选
      </Button>
    </div>
  );
  return (
    <>
      <main className="site-wrap page-main catalogue" tabIndex={-1} id="main">
        <Tabs
          value={install ? "install" : "preview"}
          onValueChange={(v) => update({ install: v === "install" })}
        >
          <header className="catalogue-heading">
            <h1 className="page-heading">
              组件目录
              <span aria-live="polite">{result.length}</span>
            </h1>
            <div className="catalogue-filter ws-control">
              <Search className="size-4 shrink-0 text-ws-muted" />
              <input
                ref={input}
                type="text"
                value={query}
                aria-label="按名称或用途查找组件"
                onChange={(e) => update({ query: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === "Escape") update({ query: "" });
                }}
                placeholder="搜索名称、用途或编号"
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-ws-label sm:text-sm"
              />
              {query && (
                <Button
                  aria-label="清空搜索"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => {
                    update({ query: "" });
                    input.current?.focus();
                  }}
                >
                  <X />
                </Button>
              )}
            </div>
            <TabsList className="catalogue-tabs" aria-label="目录视图">
              <TabsTab value="preview">
                <LayoutGrid className="size-4" />
                预览
              </TabsTab>
              <TabsTab value="install">
                <Terminal className="size-4" />
                安装
                {selected.length > 0 && ` (${selected.length})`}
              </TabsTab>
            </TabsList>
            <div className="compact-filter ws-control">
              <select aria-label="分类" value={group} onChange={(e) => selectGroup(e.target.value)}>
                {sections.map(({ id, title, count }) => (
                  <option key={id} value={id}>
                    {title} ({count})
                  </option>
                ))}
              </select>
              <ChevronDown className="size-4 text-ws-muted" />
            </div>
          </header>
          <div className="catalogue-body">
            <aside className="catalogue-groups" aria-label="分类">
              <h2>分类</h2>
              {sections.map(({ id, title, count }) => (
                <Button
                  key={id}
                  variant={group === id ? "solid" : "ghost"}
                  aria-pressed={group === id}
                  onClick={() => selectGroup(id)}
                >
                  {title}
                  <span aria-hidden="true">{count}</span>
                </Button>
              ))}
            </aside>
            <TabsPanel value="preview" className="catalogue-page pt-0">
              <h2 className="sr-only">组件示例</h2>
              {result.length ? <ComponentGrid entries={result} /> : empty}
            </TabsPanel>
            <TabsPanel value="install" className="catalogue-page pt-0">
              <PartPicker
                entries={result}
                selected={selected}
                onChange={(ids) => update({ selected: ids })}
                empty={empty}
              />
            </TabsPanel>
          </div>
        </Tabs>
      </main>
      <Footer />
    </>
  );
}
