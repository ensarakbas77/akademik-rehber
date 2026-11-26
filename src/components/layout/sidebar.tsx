"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { groupForPath, navigation, normalizePath } from "@/content/navigation";
import { cn } from "@/lib/cn";

/**
 * Bölümler ve sayfalar listesi. Masaüstünde sol sütunda, mobilde
 * MobileNav çekmecesinin içinde kullanılır. Yalnızca okunan sayfanın bölümü
 * açık gelir; diğer bölümlerin başlığına tıklayınca sayfaları açılır.
 */
export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const current = normalizePath(usePathname());
  const currentKey = groupForPath(current)?.key;
  const [open, setOpen] = useState<Set<string>>(
    () => new Set(currentKey ? [currentKey] : []),
  );

  // Başka bir bölüme geçilince o bölüm de açılır (render sırasında, effect'siz).
  const [lastKey, setLastKey] = useState(currentKey);
  if (currentKey !== lastKey) {
    setLastKey(currentKey);
    if (currentKey && !open.has(currentKey)) {
      setOpen(new Set(open).add(currentKey));
    }
  }

  const toggle = (key: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <nav aria-label="Rehber bölümleri">
      <ul className="space-y-1">
        {navigation.map((group) => {
          const Icon = group.icon;
          const isOpen = open.has(group.key);
          const listId = `bolum-${group.key}`;
          const style = {
            "--sec": `var(--sec-${group.key})`,
          } as React.CSSProperties;
          return (
            <li key={group.title} style={style}>
              <button
                type="button"
                onClick={() => toggle(group.key)}
                aria-expanded={isOpen}
                aria-controls={listId}
                className="flex w-full items-center gap-2.5 rounded-lg px-1 py-1.5 text-left text-[0.9375rem] font-semibold text-fg transition-colors hover:bg-surface motion-reduce:transition-none"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-(--sec)/12 text-(--sec)">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="flex-1">{group.title}</span>
                <ChevronRight
                  className={cn(
                    "size-4 shrink-0 text-muted transition-transform motion-reduce:transition-none",
                    isOpen && "rotate-90",
                  )}
                  aria-hidden
                />
              </button>
              <ul
                id={listId}
                hidden={!isOpen}
                className="mt-1 mb-3 ml-[1.125rem] space-y-0.5 border-l border-border pl-3"
              >
                {group.pages.map((page) => {
                  if (!page.ready) {
                    return (
                      <li key={page.href}>
                        <span
                          aria-disabled="true"
                          title="Yakında"
                          className="block rounded-lg px-3 py-1.5 text-sm text-muted/70"
                        >
                          {page.title}
                          <span className="sr-only"> (yakında)</span>
                        </span>
                      </li>
                    );
                  }
                  const active = normalizePath(page.href) === current;
                  return (
                    <li key={page.href}>
                      <Link
                        href={page.href}
                        onClick={onNavigate}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block rounded-lg px-3 py-1.5 text-sm transition-colors motion-reduce:transition-none",
                          active
                            ? "bg-(--sec)/10 font-medium text-(--sec)"
                            : "text-muted hover:bg-surface hover:text-fg",
                        )}
                      >
                        {page.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
