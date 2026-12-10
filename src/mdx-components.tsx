import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { isValidElement, type ReactNode } from "react";
import { KouBelgeler } from "@/components/kou/kou-belgeler";
import { DerlemeNotu } from "@/components/tools/derleme-notu";
import { ToolInfoBox } from "@/components/tools/tool-info-box";
import { ToolLinkCard, ToolLinks } from "@/components/tools/tool-link-card";
import { ToolTable } from "@/components/tools/tool-table";
import { Callout } from "@/components/ui/callout";
import { Checklist } from "@/components/ui/checklist";
import { DownloadCard } from "@/components/ui/download-card";
import { Kaynak } from "@/components/ui/kaynak";
import { LastChecked } from "@/components/ui/last-checked";
import { Step, Steps } from "@/components/ui/steps";
import { isReadyPath } from "@/content/navigation";
import { slugify } from "@/lib/slugify";

/** Başlığın düz metnini çıkarır (kalın, kod gibi iç etiketler dahil). */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node))
    return textOf(node.props.children);
  return "";
}

const prose = "leading-7 text-pretty";
const link =
  "font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent";

// MDX'teki Markdown etiketleri sitenin tasarımına buradan bağlanır.
const components: MDXComponents = {
  h1: (props) => (
    <h1
      className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
      {...props}
    />
  ),
  h2: ({ children, ...props }) => (
    <h2
      id={slugify(textOf(children))}
      className="relative mt-14 mb-5 scroll-mt-20 border-b border-border pb-3 pl-4 text-2xl font-semibold tracking-tight text-balance before:absolute before:top-[0.2em] before:left-0 before:h-[0.85em] before:w-1.5 before:rounded-full before:bg-accent sm:text-3xl"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3
      id={slugify(textOf(children))}
      className="mt-10 mb-3 scroll-mt-20 text-lg font-semibold text-accent sm:text-xl"
      {...props}
    >
      {children}
    </h3>
  ),
  p: (props) => <p className={`my-5 ${prose}`} {...props} />,
  ul: (props) => (
    <ul className={`my-5 list-disc space-y-2 pl-6 ${prose}`} {...props} />
  ),
  ol: (props) => (
    <ol className={`my-5 list-decimal space-y-2 pl-6 ${prose}`} {...props} />
  ),
  li: (props) => <li className="pl-1 marker:text-accent" {...props} />,
  strong: (props) => <strong className="font-semibold" {...props} />,
  // Site içi linkler next/link'e gider, böylece basePath önekini otomatik alır.
  // Henüz yazılmamış sayfaya giden link düz metin olarak, "(yakında)" notuyla
  // görünür; sayfa navigation.ts'te ready olunca kendiliğinden link olur.
  a: ({ href = "", children, ...props }) => {
    if (!href.startsWith("/"))
      return (
        <a href={href} className={link} {...props}>
          {children}
        </a>
      );
    if (!isReadyPath(href.split("#")[0]))
      return (
        <span>
          {children} <span className="text-sm text-muted">(yakında)</span>
        </span>
      );
    return (
      <Link href={href} className={link} {...props}>
        {children}
      </Link>
    );
  },
  blockquote: (props) => (
    <blockquote
      className="my-6 rounded-r-lg border-l-4 border-accent/60 bg-accent/5 py-1 pr-4 pl-4 text-muted [&>p]:my-2"
      {...props}
    />
  ),
  hr: (props) => <hr className="my-10 border-border" {...props} />,
  // Geniş tablolar metin genişliğini aşabilir, mobilde yatay kaydırılır.
  table: (props) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-border">
      <table
        className="w-full border-collapse text-left text-sm [&_tbody_tr:last-child_td]:border-0"
        {...props}
      />
    </div>
  ),
  thead: (props) => <thead className="bg-accent/8" {...props} />,
  th: (props) => (
    <th
      className="border-b border-border px-4 py-2.5 font-semibold whitespace-nowrap"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border-b border-border px-4 py-2.5 align-top" {...props} />
  ),
  code: (props) => (
    <code
      className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[0.875em]"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-6 overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-sm leading-6 [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em]"
      {...props}
    />
  ),
  // MDX'te import etmeden kullanılabilen proje bileşenleri.
  Callout,
  Checklist,
  DerlemeNotu,
  DownloadCard,
  Kaynak,
  KouBelgeler,
  LastChecked,
  Step,
  Steps,
  ToolInfoBox,
  ToolLinkCard,
  ToolLinks,
  ToolTable,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
