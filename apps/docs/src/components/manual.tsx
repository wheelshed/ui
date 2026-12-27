import { useEffect, useState } from "react";
import base from "../../../../packages/ui/src/styles/base.css?raw";
import tokens from "../../../../packages/ui/src/styles/tokens.css?raw";
import type { Locale } from "../docs/i18n";
import { REPO } from "../docs/registry";
import { CodeBlock } from "./code-block";

interface SourceFile {
  path: string;
  content: string;
}
interface RegistryItem {
  dependencies?: string[];
  registryDependencies?: string[];
  files?: SourceFile[];
}

async function getFiles(slugs: string[], icons: boolean, signal: AbortSignal) {
  const pending = new Map<string, RegistryItem>();
  const packages = new Set<string>();
  if (icons) packages.add("lucide-react");
  async function load(name: string): Promise<void> {
    if (name === "tokens" || pending.has(name)) return;
    pending.set(name, {});
    const response = await fetch(`${import.meta.env.BASE_URL}r/${name}.json`, { signal });
    if (!response.ok) throw new Error(`Missing source for ${name}`);
    const item: RegistryItem = await response.json();
    pending.set(name, item);
    for (const dep of item.dependencies ?? []) packages.add(dep);
    await Promise.all(
      (item.registryDependencies ?? []).map((url) => {
        const slug = /\/([a-z-]+)\.json$/.exec(url)?.[1];
        if (!slug) throw new Error("Unknown dependency");
        return load(slug);
      }),
    );
  }
  await Promise.all(slugs.map(load));
  const files = Array.from(pending.values()).flatMap((item) => item.files ?? []);
  files.push({ path: "globals.css", content: `${tokens}\n${base}` });
  return { files, dependencies: [...packages].sort().join(" ") };
}

export default function Manual({
  names,
  icons,
  add,
  locale,
}: {
  names: string;
  icons: boolean;
  add: string;
  locale: Locale;
}) {
  const zh = locale === "zh";
  const [data, setData] = useState<Awaited<ReturnType<typeof getFiles>> | null>(null);
  const [failed, setFailed] = useState(false);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    getFiles(names.split(" "), icons, controller.signal)
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [names, icons]);
  if (failed)
    return (
      <p role="alert">
        {zh ? "暂时无法读取安装文件。" : "Source files are unavailable. "}{" "}
        <a className="text-link" href={`${REPO}/tree/main/packages/ui/src`}>
          GitHub
        </a>
      </p>
    );
  if (!data) return <p role="status">{zh ? "读取源码中…" : "Loading source…"}</p>;
  const file = data.files[index]!;
  return (
    <div className="grid min-w-0 gap-4">
      <CodeBlock
        code={`${add} ${data.dependencies}`}
        lang="bash"
        locale={locale}
        filename={zh ? "安装依赖" : "Install dependencies"}
      />
      <p className="note">
        {zh
          ? "复制下拉列表中的每个文件。将 @/ 指向源码根目录，把 globals.css 的内容追加到已引入 Tailwind CSS v4 的全局样式中。"
          : "Copy each file below. Resolve @/ to your source directory and append globals.css to the stylesheet that imports Tailwind CSS v4."}
      </p>
      <label className="flex min-w-0 items-center gap-3 text-sm">
        <span className="shrink-0">{zh ? "安装文件" : "Source files"}</span>
        <select
          className="ws-control h-8 min-w-0 max-w-full px-2"
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        >
          {data.files.map(({ path }, i) => (
            <option key={path} value={i}>
              {path}
            </option>
          ))}
        </select>
      </label>
      <CodeBlock
        key={file.path}
        code={file.content}
        lang={file.path.endsWith("css") ? "css" : "tsx"}
        locale={locale}
        filename={file.path}
      />
    </div>
  );
}
