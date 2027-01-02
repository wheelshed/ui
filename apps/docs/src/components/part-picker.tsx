import { Button } from "@wheelshed/ui/button";
import { Checkbox } from "@wheelshed/ui/checkbox";
import { ArrowUpRight, ChevronDown, Terminal, X } from "lucide-react";
import { Fragment, useState } from "react";
import { CATALOG, displayTitle, type Entry, partNumber } from "../docs/catalog";
import { addComponents, useInstall } from "../docs/install";
import { componentHref, guideHref } from "../docs/registry";
import { CopyButton } from "./copy";
import { ManagerSelect } from "./manager-select";

function CommandText({ command }: { command: string }) {
  const [expanded, setExpanded] = useState(false);
  const [prefix, ...urls] = command.split(/ (?=https:\/\/)/);
  return (
    <div className="command-lines" data-full={expanded || undefined}>
      <section
        className="picker-code"
        aria-label="shadcn 命令"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: Focus lets keyboard users scroll or select the entire command.
        tabIndex={0}
        onKeyDown={(event) => {
          if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "a") {
            event.preventDefault();
            getSelection()?.selectAllChildren(event.currentTarget);
          }
        }}
      >
        <code>
          <strong>{prefix}</strong>
          {urls.map((url) => {
            const cut = url.lastIndexOf("/") + 1;
            const folder = url.lastIndexOf("/", cut - 2);
            return (
              <Fragment key={url}>
                {" "}
                <span>
                  <i>{url.slice(0, folder)}</i>
                  {url.slice(folder, cut)}
                  <b>{url.slice(cut)}</b>
                </span>
              </Fragment>
            );
          })}
        </code>
      </section>
      <Button
        size="sm"
        variant="ghost"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "缩短地址" : "显示完整地址"}
        <ChevronDown className="size-3.5" />
      </Button>
    </div>
  );
}

export function PartPicker({
  entries,
  selected,
  onChange,
  empty,
}: {
  entries: Entry[];
  selected: string[];
  onChange: (ids: string[]) => void;
  empty: React.ReactNode;
}) {
  const { run, manager, setManager } = useInstall();
  const [review, setReview] = useState(false);
  const [pinned, setPinned] = useState(() => new Set(selected));
  const ordered = pinned.size
    ? [
        ...entries.filter((part) => pinned.has(part.slug)),
        ...entries.filter((part) => !pinned.has(part.slug)),
      ]
    : entries;
  const items = CATALOG.filter((entry) => selected.includes(entry.slug));
  const command = addComponents(run, selected);
  const remove = (slug: string) => onChange(selected.filter((id) => id !== slug));
  const all = entries.length > 0 && entries.every((entry) => selected.includes(entry.slug));
  const some = entries.some((entry) => selected.includes(entry.slug));
  return (
    <div className="part-picker">
      <div>
        {entries.length ? (
          <>
            <label className="picker-all">
              <Checkbox
                checked={all}
                indeterminate={!all && some}
                onCheckedChange={(checked) => {
                  const visible = new Set(entries.map((entry) => entry.slug));
                  onChange(
                    checked
                      ? Array.from(new Set([...selected, ...visible]))
                      : selected.filter((id) => !visible.has(id)),
                  );
                }}
              />
              选择全部 {entries.length} 项
            </label>
            <ul className="picker-list">
              {ordered.map((entry) => (
                <li key={entry.slug}>
                  <label>
                    <Checkbox
                      aria-label={entry.titleZh}
                      checked={selected.includes(entry.slug)}
                      onCheckedChange={(checked) =>
                        checked ? onChange([...selected, entry.slug]) : remove(entry.slug)
                      }
                    />
                    <span className="part-number">{partNumber(entry.slug)}</span>
                    <span>
                      <strong>{displayTitle(entry)}</strong>
                      <span>{entry.description}</span>
                    </span>
                  </label>
                  <a href={componentHref(entry.slug)} aria-label={`${entry.titleZh}文档`}>
                    <ArrowUpRight className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          empty
        )}
      </div>
      <section data-review={review || undefined} className="picker-summary" aria-label="安装命令">
        <div className="picker-heading">
          <h2 aria-live="polite">已选 {items.length} 项</h2>
          {items.length > 0 && (
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setPinned(new Set());
                  setReview(false);
                  onChange([]);
                }}
              >
                清空
              </Button>
            </div>
          )}
        </div>
        {items.length > 0 ? (
          <>
            <div className="picked-parts">
              {items.map((entry) => (
                <button
                  type="button"
                  key={entry.slug}
                  aria-label={`移除${entry.titleZh}`}
                  onClick={() => remove(entry.slug)}
                >
                  {entry.titleZh}
                  <X className="size-3" />
                </button>
              ))}
            </div>
            <div className="picker-terminal">
              <div className="picker-command">
                <div className="flex items-center gap-1.5">
                  <Terminal aria-hidden="true" className="size-4" />
                  <ManagerSelect manager={manager} setManager={setManager} />
                </div>
                <CopyButton key={command} text={command} label="复制命令" showLabel />
              </div>
              <button
                type="button"
                className="review-parts ws-focus"
                onClick={() => setReview(!review)}
                aria-expanded={review}
              >
                {review ? (
                  <span className="me-auto text-ws-muted">复制时包含完整地址</span>
                ) : (
                  <code>{command.split(" https://")[0]}</code>
                )}
                <span>详情</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <CommandText command={command} />
            </div>
          </>
        ) : (
          <p>勾选要使用的组件，生成一条 shadcn 安装命令。切换分类会保留选择。</p>
        )}
        <a className="text-link" href={guideHref("installation")}>
          项目准备
        </a>
      </section>
    </div>
  );
}
