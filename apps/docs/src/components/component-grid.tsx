import { Button } from "@wheelshed/ui/button";
import { ArrowUpRight, Plus, RotateCcw } from "lucide-react";
import { useState } from "react";
import { type Entry, partNumber } from "../docs/catalog";
import { componentHref } from "../docs/registry";
import { LiveExample } from "./live-example";

function ButtonCounter() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="solid" onClick={() => setCount((n) => n + 1)}>
        <Plus /> 计数{" "}
        <span className="tabular-nums" aria-live="polite">
          {count}
        </span>
      </Button>
      <Button onClick={() => setCount(0)} disabled={count === 0}>
        <RotateCcw /> 重置
      </Button>
    </div>
  );
}

export function ComponentGrid({ entries }: { entries: Entry[] }) {
  return (
    <div className="component-grid">
      {entries.map((item) => (
        <article key={item.slug} className="sample" data-component={item.slug}>
          <h3>
            <a href={componentHref(item.slug)}>
              <span aria-hidden="true" className="sample-meta">
                {partNumber(item.slug)}
              </span>
              <span className="sample-name">
                {item.titleZh} <span>{item.title}</span>
              </span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </h3>
          <p>{item.description}</p>
          <div className="sample-display">
            {item.slug === "button" ? <ButtonCounter /> : <LiveExample id={item.slug} />}
          </div>
        </article>
      ))}
    </div>
  );
}
