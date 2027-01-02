import { Button } from "@wheelshed/ui/button";
import { Drawer, DrawerPopup, DrawerTitle, DrawerTrigger } from "@wheelshed/ui/drawer";
import { Kbd } from "@wheelshed/ui/kbd";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@wheelshed/ui/tooltip";
import { ArrowUpRight, Menu, Moon, Search, Sun } from "lucide-react";
import { type ReactElement, useEffect, useRef, useState } from "react";
import { partNumber } from "../docs/catalog";
import { homeHref, RELEASE } from "../docs/distribution";
import { componentHref, GUIDES, guideHref, NAV, REPO, SECTIONS } from "../docs/registry";

interface NavProps {
  href: string;
}

export function Sidebar({ href, onNavigate }: NavProps & { onNavigate?: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!href) return;
    const active = ref.current?.querySelector<HTMLElement>("[aria-current=page]");
    const viewport = ref.current?.parentElement;
    if (!active || !viewport?.clientHeight) return;
    const bounds = viewport.getBoundingClientRect();
    const link = active.getBoundingClientRect();
    if (link.top < bounds.top + 16 || link.bottom > bounds.bottom - 16) {
      viewport.scrollTop += link.top - bounds.top - viewport.clientHeight / 3;
    }
  }, [href]);
  return (
    <nav ref={ref} className="sidebar" aria-label="文档目录">
      <div>
        <h2>快速上手</h2>
        {GUIDES.map((guide) => (
          <a
            key={guide.slug}
            href={guideHref(guide.slug)}
            aria-current={href === guideHref(guide.slug) ? "page" : undefined}
            onClick={onNavigate}
          >
            {guide.title}
          </a>
        ))}
      </div>
      {SECTIONS.map(({ id, title, entries }) => (
        <div key={id}>
          <h2>{title}</h2>
          {entries.map((entry) => (
            <a
              key={entry.slug}
              href={componentHref(entry.slug)}
              onClick={onNavigate}
              aria-current={href === componentHref(entry.slug) ? "page" : undefined}
            >
              <span
                aria-hidden="true"
                className="sidebar-no"
                data-number={partNumber(entry.slug)}
              />
              <span className="truncate">{entry.titleZh}</span>
              <span className="ms-1.5 truncate text-xs text-ws-label">{entry.title}</span>
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}

function Logo() {
  return (
    <a href={homeHref} className="brand ws-focus" aria-label="Wheel Shed UI">
      <svg viewBox="4 4 56 56" width="24" height="24" aria-hidden="true" fill="currentColor">
        <path
          fillRule="evenodd"
          d="M32 8A48 48 0 0 1 56 49.5A48 48 0 0 1 8 49.5A48 48 0 0 1 32 8ZM24 28H40V44H24Z"
        />
        <path d="M27 31h10v10H27z" fill="var(--ws-accent)" />
      </svg>
      <span>Wheel Shed UI</span>
    </a>
  );
}

export function Hint({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipPopup>{label}</TooltipPopup>
    </Tooltip>
  );
}

function NavLinks({ href }: NavProps) {
  const path = href.slice(homeHref.length);
  const current = path.startsWith("docs/components/") ? "components" : path.split("/")[0];
  return (
    <>
      {NAV.map((item) => (
        <a
          key={item.slug}
          href={item.href}
          aria-current={current === item.slug ? "page" : undefined}
        >
          {item.title}
        </a>
      ))}
    </>
  );
}

export function Header({
  href,
  theme,
  toggleTheme,
  showSearch,
}: NavProps & {
  theme: "light" | "dark";
  toggleTheme: () => void;
  showSearch: () => void;
}) {
  const [open, setOpen] = useState(false);
  const themeLabel = theme === "light" ? "切换到深色" : "切换到浅色";
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  return (
    <header className="site-header">
      <div className="site-wrap flex h-full items-center gap-2 sm:gap-5">
        <div className="-ms-1.5 lg:hidden">
          <Drawer open={open} onOpenChange={setOpen} swipeDirection="left">
            <DrawerTrigger render={<Button variant="ghost" size="icon" aria-label="打开菜单" />}>
              <Menu className="size-5" />
            </DrawerTrigger>
            <DrawerPopup side="left" closeLabel="关闭目录" className="max-w-80 pb-0">
              <DrawerTitle>Wheel Shed UI</DrawerTitle>
              <nav className="nav-links my-4 flex flex-wrap gap-3 pb-4" aria-label="站点导航">
                {NAV.map((item) => (
                  <a key={item.slug} href={item.href} onClick={() => setOpen(false)}>
                    {item.title}
                  </a>
                ))}
                <a href={REPO} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </nav>
              <div className="min-h-0 flex-1 overflow-y-auto border-t border-ws-rule pt-4">
                <Sidebar href={href} onNavigate={() => setOpen(false)} />
              </div>
            </DrawerPopup>
          </Drawer>
        </div>
        <Logo />
        <nav className="nav-links ms-4 hidden items-center gap-6 lg:flex" aria-label="主导航">
          <NavLinks href={href} />
        </nav>
        <div className="ms-auto flex items-center gap-1">
          <button
            type="button"
            aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
            onClick={showSearch}
            className="search-trigger ws-focus"
          >
            <Search className="size-[16px] shrink-0 sm:size-[14px]" />
            <span className="sr-only sm:not-sr-only">搜索组件与文档…</span>
            <Kbd aria-hidden className="ms-auto hidden sm:inline-flex">
              {isMac ? "⌘" : "Ctrl "}K
            </Kbd>
          </button>
          <Hint label="GitHub">
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:inline-flex"
              aria-label="GitHub"
              render={<a href={REPO} target="_blank" rel="noreferrer" />}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-[17px]"
                aria-hidden="true"
                fill="currentColor"
              >
                <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.23c-3.21.7-3.89-1.36-3.89-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.74-1.54-2.56-.3-5.25-1.29-5.25-5.71 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.12-3.07 0 0 .97-.32 3.17 1.18a10.99 10.99 0 0 1 5.77 0c2.21-1.5 3.18-1.18 3.18-1.18.63 1.6.23 2.78.11 3.07a4.46 4.46 0 0 1 1.19 3.1c0 4.43-2.7 5.41-5.27 5.7.42.36.78 1.06.78 2.14v3.25c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
              </svg>
            </Button>
          </Hint>
          <Hint label={themeLabel}>
            <Button variant="ghost" size="icon" aria-label={themeLabel} onClick={toggleTheme}>
              {theme === "light" ? (
                <Moon className="size-[16px]" />
              ) : (
                <Sun className="size-[17px]" />
              )}
            </Button>
          </Hint>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-wrap flex flex-wrap items-center justify-between gap-4 border-t border-ws-rule py-8 text-[13px] text-ws-muted">
      <span>
        Wheel Shed UI <span className="mx-1.5 text-ws-label">·</span>{" "}
        <a href={`${REPO}/blob/main/LICENSE`} className="hover:text-ws-ink">
          MIT
        </a>
      </span>
      <nav className="flex gap-6" aria-label="页脚">
        <a href={guideHref("installation")} className="hover:text-ws-ink">
          安装
        </a>
        <a href={RELEASE} className="hover:text-ws-ink">
          版本记录
        </a>
        <a href={REPO} className="inline-flex items-center gap-1 hover:text-ws-ink">
          GitHub <ArrowUpRight className="size-3.5" />
        </a>
      </nav>
    </footer>
  );
}
