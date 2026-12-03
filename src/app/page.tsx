import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { HeroIllustration } from "@/components/home/hero-illustration";
import { LogoMark } from "@/components/icons/logo";
import { navigation, readyPages, type NavGroup } from "@/content/navigation";
import { site } from "@/content/site";
import { tools } from "@/content/tools";

// Ana sayfa: kısa giriş ve "Rehbere başla" (Giriş sayfasına), altında bölümler.

const bolumAciklamalari: Record<string, string> = {
  "Yüksek lisansta yapılması gerekenler":
    "Okuma, not tutma, danışmanla çalışma, konu seçimi ve yazma alışkanlığı üzerine tavsiyeler.",
  "Akademik kimlik":
    "ORCID, Google Scholar profili, DergiPark ve diğer akademik hesapları açmak.",
  "Kaynak bulma":
    "AND, OR ve tırnakla arama sorgusu kurmak; Google Scholar, Semantic Scholar, IEEE Xplore, ResearchRabbit; bir derginin indeksini, etki faktörünü ve Q değerini bulmak.",
  "Kaynak yönetimi":
    "Zotero ile kaynakları kaydetmek, düzenlemek ve Word'de atıf yapmak.",
  "Not alma ve takip": "Notion ve Obsidian ile literatür takip sistemi kurmak.",
  Yazım: "Word ve Zotero, Overleaf ve LaTeX, Grammarly ve QuillBot.",
  "Yapay zekâ araçları":
    "Elicit, Consensus, Perplexity, Gemini Notebook ve yapay zekâyı etik kurallara uygun kullanmak.",
  "Akademik yazım":
    "Literatür taraması adım adım, makalenin yapısı, dergi seçimi ve hakem süreci.",
  "Kocaeli Üniversitesi FBE":
    "Yönetmelik, uygulama esasları ve tez yazım kılavuzu; her kural kaynağıyla.",
};

const bolumler = navigation.filter((g) => g.title in bolumAciklamalari);

const sec = (g: NavGroup) =>
  ({ "--accent": `var(--sec-${g.key})` }) as React.CSSProperties;

export default function Home() {
  return (
    <Container>
      <section className="grid grid-cols-1 items-center gap-8 pt-6 pb-12 sm:pt-8 sm:pb-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:pt-6">
        <div>
          <p className="text-sm font-medium text-accent">
            Yüksek lisans ve doktora öğrencileri için
          </p>
          <h1 className="mt-4 flex items-center gap-4 text-4xl font-semibold tracking-tight sm:gap-5 sm:text-6xl xl:text-7xl">
            <LogoMark className="size-12 shrink-0 sm:size-16 xl:size-20" />
            {site.name}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-pretty text-muted sm:text-xl sm:leading-9">
            Akademik araçların ne işe yaradığını ve adım adım nasıl
            kullanıldığını, yüksek lisansta nelere dikkat etmek gerektiğini ve
            literatür taramasından hakem sürecine kadar akademik yazımı Türkçe
            ve uygulamalı olarak anlatan bir rehber.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/baslangic/giris/"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent/90 motion-reduce:transition-none"
            >
              Rehbere başla
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/araclar/"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-sm font-medium transition-colors hover:bg-border/40 motion-reduce:transition-none"
            >
              Tüm araçlar
            </Link>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
            {[
              [String(readyPages.length), "sayfa"],
              [String(tools.length), "araç"],
              ["Ücretsiz", "üyelik yok"],
            ].map(([deger, etiket]) => (
              <div key={etiket} className="flex flex-col-reverse gap-1">
                <dt className="text-sm text-muted">{etiket}</dt>
                <dd className="text-2xl font-semibold tracking-tight">
                  {deger}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroIllustration className="mx-auto w-full max-w-md lg:max-w-[34rem]" />
      </section>

      <section
        aria-labelledby="bolumler"
        className="border-t border-border pt-12 pb-16 sm:pt-16 sm:pb-24"
      >
        <h2
          id="bolumler"
          className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
        >
          Bölümler
        </h2>
        <ol className="mt-8 border-t border-border">
          {bolumler.map((g, i) => {
            const Icon = g.icon;
            const ilk = g.pages.find((p) => p.ready);
            const sayfa = g.pages.filter((p) => p.ready).length;
            return (
              <li
                key={g.title}
                style={sec(g)}
                className="border-b border-border"
              >
                <Link
                  href={ilk?.href ?? "/"}
                  className="group relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 py-5 pr-2 pl-4 transition-colors hover:bg-accent/5 motion-reduce:transition-none sm:gap-x-6 sm:py-6 sm:pl-6"
                >
                  <span
                    aria-hidden
                    className="absolute inset-y-3 left-0 w-1 rounded-full bg-accent opacity-0 transition-opacity group-hover:opacity-100 motion-reduce:transition-none"
                  />
                  <span className="flex items-center gap-4 sm:gap-6">
                    <span className="hidden w-7 font-mono text-sm text-muted tabular-nums sm:block">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent ring-1 ring-accent/25">
                      <Icon className="size-5" aria-hidden />
                    </span>
                  </span>
                  <span className="grid gap-1 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:items-center md:gap-8 xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
                    <span className="text-lg font-semibold text-balance">
                      {g.title}
                    </span>
                    <span className="line-clamp-2 text-sm leading-6 text-pretty text-muted md:line-clamp-none">
                      {bolumAciklamalari[g.title]}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-sm font-medium text-muted transition-colors group-hover:text-accent motion-reduce:transition-none">
                    <span className="hidden sm:inline">{sayfa} sayfa</span>
                    <span className="flex size-9 items-center justify-center rounded-full border border-border transition-colors group-hover:border-accent/50 group-hover:bg-accent group-hover:text-accent-fg motion-reduce:transition-none">
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </Container>
  );
}
