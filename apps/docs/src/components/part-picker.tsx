import { Button } from "@wheelshed/ui/button";
import { Checkbox } from "@wheelshed/ui/checkbox";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { useState } from "react";
import { CATALOG, type Entry, partNumber } from "../docs/catalog";
import type { Locale } from "../docs/i18n";
import { addComponents, managers, useInstall } from "../docs/install";
import { componentHref, guideHref } from "../docs/registry";
import { CopyButton } from "./copy";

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
              {entries.map((entry) => (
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
                className="review-parts"
                aria-expanded={review}
                onClick={() => setReview(!review)}
              >
                {zh ? "查看详情" : "Details"} <ChevronDown className="size-3.5" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onChange([])}>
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
            <div className="picker-command">
              <select
                aria-label={zh ? "包管理器" : "Package manager"}
                value={manager}
                onChange={(e) => setManager(e.target.value as typeof manager)}
              >
                {managers.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <CopyButton
                key={command}
                text={command}
                label={zh ? "复制命令" : "Copy command"}
                showLabel
                locale={locale}
              />
            </div>
            <textarea
              readOnly
              rows={Math.min(9, items.length * 2 + 1)}
              aria-label={zh ? "shadcn 命令" : "shadcn command"}
              value={command}
            />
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
