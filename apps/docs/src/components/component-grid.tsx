import { Button } from "@wheelshed/ui/button";
import { Plus, RotateCcw } from "lucide-react";
import { useState } from "react";
import type { Entry } from "../docs/catalog";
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
          <div className="sample-display">
            {item.slug === "button" ? <ButtonCounter /> : <LiveExample id={item.slug} />}
          </div>
          <h3>
            <a href={componentHref(item.slug)}>
              <span className="sample-name">
                {item.titleZh}
                <span className="sr-only"> {item.title}</span>
              </span>
            </a>
          </h3>
        </article>
      ))}
    </div>
  );
}
