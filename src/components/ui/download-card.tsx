import { FileSpreadsheet, Download } from "lucide-react";
import { asset } from "@/lib/asset";

type DownloadCardProps = {
  /** public/ içindeki dosyanın yolu, ör. "/sablonlar/x.xlsx" */
  href: string;
  title: string;
  /** Dosya türü ve boyutu, ör. "Excel (.xlsx), 22 KB" */
  meta: string;
  children?: React.ReactNode;
};

/** İndirilebilir dosya kartı. Yol basePath önekini asset() ile alır. */
export function DownloadCard({
  href,
  title,
  meta,
  children,
}: DownloadCardProps) {
  return (
    <a
      href={asset(href)}
      download
      className="group my-6 flex items-center gap-4 rounded-xl border border-accent/30 bg-accent/5 p-4 no-underline transition-colors hover:border-accent sm:p-5"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-accent ring-1 ring-accent/25">
        <FileSpreadsheet className="size-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <span className="block font-semibold text-fg">{title}</span>
        <span className="mt-0.5 block text-sm text-muted">{meta}</span>
        {children && (
          <div className="mt-2 text-sm leading-6 text-muted [&>p]:my-0">
            {children}
          </div>
        )}
      </div>
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent p-2.5 text-sm font-medium text-accent-fg transition-colors group-hover:bg-accent/90 sm:px-3 sm:py-2">
        <Download className="size-4" aria-hidden />
        <span className="sr-only sm:not-sr-only">İndir</span>
      </span>
    </a>
  );
}
