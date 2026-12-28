import { Button } from "@wheelshed/ui/button";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@wheelshed/ui/tabs";
import { ChevronDown, LayoutGrid, Search, Terminal, X } from "lucide-react";
import { useRef } from "react";
import { CATALOG } from "../docs/catalog";
import { type Collection, collectionHref, hasMatch, readCollection } from "../docs/collection";
import type { Locale } from "../docs/i18n";
import { SECTIONS } from "../docs/registry";
import { navigate } from "../docs/router";
import { ComponentGrid } from "./component-grid";
import { Footer } from "./navigation";
import { PartPicker } from "./part-picker";

export default function Catalog({ locale }: { locale: Locale }) {
  const input = useRef<HTMLInputElement>(null);
  const zh = locale === "zh";
  const state = readCollection(location.search);
  const { group, query, install, selected } = state;
  const filtered = CATALOG.filter((entry) => hasMatch(entry, query));
  const result = group ? filtered.filter((entry) => entry.group === group) : filtered;
  const sections = [{ id: "", title: { zh: "全部", en: "All" } }, ...SECTIONS].map(
    ({ id, title }) => ({
      id,
      title: title[locale],
      count: id ? filtered.filter((entry) => entry.group === id).length : filtered.length,
    }),
  );
  function update(patch: Partial<Collection>) {
    navigate(collectionHref({ ...state, ...patch }), { replace: true });
  }
  function selectGroup(id: string) {
    update({ group: id });
    if (input.current && input.current.getBoundingClientRect().top < 0)
      window.scrollTo({ top: 0, behavior: "instant" });
  }
  const label = zh ? "按名称或用途查找组件" : "Filter by name or use";
  const category = zh ? "分类" : "Category";
  const empty = (
    <div className="catalogue-empty">
      <p role="status">{zh ? "没有符合条件的组件。" : "No components match these filters."}</p>
      <Button
        onClick={() => {
          update({ group: "", query: "" });
          input.current?.focus();
        }}
      >
        {zh ? "清除筛选" : "Clear filters"}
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
              {zh ? "组件目录" : "Components"}
              <span aria-live="polite">{result.length}</span>
            </h1>
            <div className="catalogue-filter ws-control">
              <Search className="size-4 shrink-0 text-ws-muted" />
              <input
                ref={input}
                type="text"
                value={query}
                aria-label={label}
                onChange={(e) => update({ query: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === "Escape") update({ query: "" });
                }}
                placeholder={zh ? "搜索名称、用途或编号" : "Search by name, use or number"}
                className="min-w-0 flex-1 outline-none placeholder:text-ws-label sm:text-sm"
              />
              {query && (
                <Button
                  aria-label={zh ? "清空搜索" : "Clear filter"}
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
            <TabsList className="catalogue-tabs" aria-label={zh ? "目录视图" : "Catalogue view"}>
              <TabsTab value="preview">
                <LayoutGrid className="size-4" />
                {zh ? "预览" : "Examples"}
              </TabsTab>
              <TabsTab value="install">
                <Terminal className="size-4" />
                {zh ? "安装" : "Install"}
                {selected.length > 0 && ` (${selected.length})`}
              </TabsTab>
            </TabsList>
            <div className="compact-filter">
              <select
                aria-label={category}
                value={group}
                onChange={(e) => selectGroup(e.target.value)}
              >
                {sections.map(({ id, title, count }) => (
                  <option key={id} value={id}>
                    {title} ({count})
                  </option>
                ))}
              </select>
              <ChevronDown className="size-4" />
            </div>
          </header>
          <div className="catalogue-body">
            <aside className="catalogue-groups" aria-label={category}>
              <h2>{category}</h2>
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
              <h2 className="sr-only">{zh ? "组件示例" : "Component examples"}</h2>
              {result.length ? <ComponentGrid entries={result} locale={locale} /> : empty}
            </TabsPanel>
            <TabsPanel value="install" className="catalogue-page pt-0">
              <PartPicker
                entries={result}
                locale={locale}
                selected={selected}
                onChange={(ids) => update({ selected: ids })}
                empty={empty}
              />
            </TabsPanel>
          </div>
        </Tabs>
      </main>
      <Footer locale={locale} />
    </>
  );
}
