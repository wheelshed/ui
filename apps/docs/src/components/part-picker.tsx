import { Button } from "@wheelshed/ui/button";
import { Checkbox } from "@wheelshed/ui/checkbox";
import { ArrowUpRight, ChevronDown, Terminal, X } from "lucide-react";
import { Fragment, useState } from "react";
import { CATALOG, type Entry, partNumber } from "../docs/catalog";
import type { Locale } from "../docs/i18n";
import { addComponents, managers, useInstall } from "../docs/install";
import { componentHref, guideHref } from "../docs/registry";
import { CopyButton } from "./copy";

// CSS wraps the arguments visually. Selecting the text must give the same
// single shell command as the copy button, without prompts or line breaks.
function CommandText({ command, locale }: { command: string; locale: Locale }) {
  const [expanded, setExpanded] = useState(false);
  const zh = locale === "zh";
  const [prefix, ...urls] = command.split(/ (?=https:\/\/)/);
  return (
    <div className="command-lines" data-full={expanded || undefined}>
      <section
        className="picker-code"
        aria-label={locale === "zh" ? "shadcn 命令" : "shadcn command"}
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
        {expanded ? (zh ? "缩短地址" : "Shorten URLs") : zh ? "显示完整地址" : "Show full URLs"}
        <ChevronDown className="size-3.5" />
      </Button>
    </div>
  );
}

export function PartPicker({
  locale,
  entries,
  selected,
  onChange,
  empty,
}: {
  locale: Locale;
  entries: Entry[];
  selected: string[];
  onChange: (ids: string[]) => void;
  empty: React.ReactNode;
}) {
  const zh = locale === "zh";
  const { run, manager, setManager } = useInstall();
  const [review, setReview] = useState(false);
  // A shared kit opens with its parts in view. Never move a row under the
  // user's finger (or keyboard focus) while they are working down the list.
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
              {zh ? `选择全部 ${entries.length} 项` : `Select all ${entries.length}`}
            </label>
            <ul className="picker-list">
              {ordered.map((entry) => (
                <li key={entry.slug}>
                  <label>
                    <Checkbox
                      aria-label={zh ? entry.titleZh : entry.title}
                      checked={selected.includes(entry.slug)}
                      onCheckedChange={(checked) =>
                        checked ? onChange([...selected, entry.slug]) : remove(entry.slug)
                      }
                    />
                    <span className="part-number">{partNumber(entry.slug)}</span>
                    <span>
                      <strong>
                        {entry.title}
                        {zh && ` · ${entry.titleZh}`}
                      </strong>
                      <span>{entry.description[locale]}</span>
                    </span>
                  </label>
                  <a
                    href={componentHref(entry.slug)}
                    aria-label={zh ? `${entry.titleZh}文档` : `${entry.title} docs`}
                  >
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
      <section
        data-review={review || undefined}
        className="picker-summary"
        aria-label={zh ? "安装命令" : "Install command"}
      >
        <div className="picker-heading">
          <h2 aria-live="polite">{zh ? `已选 ${items.length} 项` : `${items.length} selected`}</h2>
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
                {zh ? "清空" : "Clear"}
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
                  aria-label={zh ? `移除${entry.titleZh}` : `Remove ${entry.title}`}
                  onClick={() => remove(entry.slug)}
                >
                  {zh ? entry.titleZh : entry.title}
                  <X className="size-3" />
                </button>
              ))}
            </div>
            <div className="picker-terminal">
              <div className="picker-command">
                <div className="flex items-center gap-1.5">
                  <Terminal aria-hidden="true" className="size-4" />
                  <select
                    aria-label={zh ? "包管理器" : "Package manager"}
                    value={manager}
                    onChange={(e) => setManager(e.target.value as typeof manager)}
                  >
                    {managers.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <CopyButton
                  key={command}
                  text={command}
                  label={zh ? "复制命令" : "Copy command"}
                  showLabel
                  locale={locale}
                />
              </div>
              <button
                type="button"
                className="review-parts ws-focus"
                onClick={() => setReview(!review)}
                aria-expanded={review}
              >
                <code>{command.split(" https://")[0]}</code>
                <span>{zh ? "详情" : "Details"}</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <CommandText command={command} locale={locale} />
            </div>
          </>
        ) : (
          <p>
            {zh
              ? "勾选要使用的组件，生成一条 shadcn 安装命令。切换分类会保留选择。"
              : "Choose components to build one shadcn command. Your selection stays as you filter."}
          </p>
        )}
        <a className="text-link" href={guideHref("installation")}>
          {zh ? "项目准备" : "Project setup"}
        </a>
      </section>
    </div>
  );
}
