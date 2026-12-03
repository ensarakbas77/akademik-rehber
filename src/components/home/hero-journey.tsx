import Link from "next/link";
import {
  BookOpen,
  Library,
  PenLine,
  Search,
  Send,
  type LucideIcon,
} from "lucide-react";

// Ana sayfa girişindeki görsel: bir makalenin aramadan yayına yolculuğu.
// Her durak ilgili sayfaya gider; renkler bölüm renklerinden (--sec-*).

type Durak = {
  baslik: string;
  aciklama: string;
  href: string;
  renk: string;
  icon: LucideIcon;
  onizleme: React.ReactNode;
};

const Cizgi = ({ w, vurgu = false }: { w: string; vurgu?: boolean }) => (
  <span
    className={`block h-1.5 rounded-full ${vurgu ? "bg-accent/45" : "bg-border"}`}
    style={{ width: w }}
  />
);

const duraklar: Durak[] = [
  {
    baslik: "Ara",
    aciklama: "Doğru sorguyla doğru makaleyi bul",
    href: "/kaynak-bulma/arama-sorgusu/",
    renk: "bulma",
    icon: Search,
    onizleme: (
      <code className="block truncate rounded-md border border-border bg-bg px-2 py-1 font-mono text-[11px] text-muted">
        <span className="text-accent">(</span>&quot;transfer learning&quot;{" "}
        <span className="font-semibold text-accent">OR</span> pretrain*
        <span className="text-accent">)</span>{" "}
        <span className="font-semibold text-accent">AND</span> &quot;chest
        X-ray&quot;
      </code>
    ),
  },
  {
    baslik: "Oku",
    aciklama: "Makaleyi katman katman oku, not al",
    href: "/yapilmasi-gerekenler/makale-nasil-okunur/",
    renk: "gerekenler",
    icon: BookOpen,
    onizleme: (
      <span className="flex flex-col gap-1.5">
        <Cizgi w="92%" />
        <Cizgi w="70%" vurgu />
        <Cizgi w="84%" />
      </span>
    ),
  },
  {
    baslik: "Kaydet",
    aciklama: "Kaynağını Zotero'ya, notunu tabloya ekle",
    href: "/kaynak-yonetimi/zotero/",
    renk: "yonetim",
    icon: Library,
    onizleme: (
      <span className="flex items-center gap-2">
        <span className="flex flex-1 flex-col gap-1.5">
          <Cizgi w="80%" />
          <Cizgi w="55%" />
        </span>
        <span className="rounded-full bg-accent/12 px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
          DOI
        </span>
      </span>
    ),
  },
  {
    baslik: "Yaz",
    aciklama: "Literatürü karşılaştır, kendi cümlelerinle yaz",
    href: "/akademik-yazim/literatur-taramasi/",
    renk: "akyazim",
    icon: PenLine,
    onizleme: (
      <span className="flex items-center gap-1.5">
        <Cizgi w="38%" />
        <span className="rounded bg-accent/12 px-1 font-mono text-[10px] font-medium text-accent">
          [1]
        </span>
        <Cizgi w="30%" />
        <span className="rounded bg-accent/12 px-1 font-mono text-[10px] font-medium text-accent">
          [2]
        </span>
      </span>
    ),
  },
  {
    baslik: "Yayımla",
    aciklama: "Dergini seç, gönder, hakeme yanıt ver",
    href: "/akademik-yazim/dergi-secimi/",
    renk: "kimlik",
    icon: Send,
    onizleme: (
      <span className="flex flex-wrap gap-1.5 text-[10px] font-medium">
        <span className="rounded-full border border-border px-2 py-0.5 text-muted">
          Gönderildi
        </span>
        <span className="rounded-full border border-border px-2 py-0.5 text-muted">
          Hakemde
        </span>
        <span className="rounded-full bg-accent/12 px-2 py-0.5 text-accent">
          Kabul
        </span>
      </span>
    ),
  },
];

export function HeroJourney() {
  return (
    <figure className="relative min-w-0">
      {/* Noktalı zemin: kenarlara doğru kaybolur */}
      <div
        aria-hidden
        className="absolute inset-x-0 -inset-y-6 -z-10 [mask-image:radial-gradient(closest-side,black,transparent)] opacity-70 lg:-inset-6"
        style={{
          backgroundImage:
            "radial-gradient(var(--border) 1.2px, transparent 1.2px)",
          backgroundSize: "18px 18px",
        }}
      />
      <figcaption className="sr-only">
        Bir makalenin yolculuğu: ara, oku, kaydet, yaz, yayımla.
      </figcaption>
      <ol className="relative flex flex-col gap-3">
        {/* Durakları birleştiren kesik çizgi */}
        <span
          aria-hidden
          className="absolute top-6 bottom-6 left-[1.6rem] border-l-2 border-dashed border-border sm:left-[1.85rem]"
        />
        {duraklar.map((d, i) => {
          const Icon = d.icon;
          return (
            <li
              key={d.baslik}
              style={
                { "--accent": `var(--sec-${d.renk})` } as React.CSSProperties
              }
              className={i % 2 === 1 ? "sm:ml-10" : "sm:mr-10"}
            >
              <Link
                href={d.href}
                className="group relative flex items-start gap-3 rounded-xl border border-border bg-surface p-3 shadow-sm transition-colors hover:border-accent/50 motion-reduce:transition-none sm:gap-4 sm:p-4"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-fg ring-4 ring-bg sm:size-9">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-2">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-xs font-medium text-accent tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-semibold">{d.baslik}</span>
                    <span className="text-sm text-muted">{d.aciklama}</span>
                  </span>
                  {d.onizleme}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
