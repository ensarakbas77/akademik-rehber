# CLAUDE.md: Akademik Rehber (akademik-rehber)

> Bu dosya projenin amacını, kararlarını ve çalışma kurallarını anlatır. Bu depoda çalışan Claude işe başlamadan önce bu dosyayı **ve tasarım skill'ini** okumalı.
> Hazırlanma: 5 Kasım 2026 (claude.ai'deki planlama oturumundan).

---

## 0. Önce oku: Tasarım ve kurulum skill'i

**Skill:** `static-site-frontend` → `.claude/skills/static-site-frontend/SKILL.md`

Skill şunları tanımlar: Next.js statik dışa aktarma kurulumu, `basePath` ve görsel yolları, tasarım değişkenleri (`globals.css`), tipografi, temel bileşenler (Header, Footer, Button, Card, Badge, Callout, CodeBlock), titreme olmadan koyu tema, Türkçe arayüz ve teslim öncesi doğrulama adımları.

**Öncelik sırası:**
1. Bu dosyadaki **"Skill'den bilinçli sapmalar"** (Bölüm 3.1). Bunlar Ensar'ın açık isteği.
2. Skill (`static-site-frontend`)
3. Bu dosyanın geri kalanı

Skill ile bu dosya arasında başka bir çelişki görürsen skill'e uy ve Ensar'a bildir.

---

## 1. Proje ne?

Yüksek lisans ve doktora öğrencileri için **Türkçe, uygulamalı bir akademik araçlar rehberi**. Bir dokümantasyon sitesi gibi çalışacak.

- **Amaç (dört ayak):**
  1. **Araçlar:** Her aracın **ne işe yaradığını**, **ne zaman kullanılacağını** ve **adım adım nasıl kullanılacağını** anlatmak. Örnek: Zotero'yu kurulumdan Word'de APA kaynakçası üretmeye kadar uygulamalı göstermek.
  2. **Alışkanlıklar ve tavsiyeler:** Yüksek lisansta **ne yapılması gerektiğini** anlatmak (okumaya erken başla, kaynaklarını düzenli tut, danışmanına hazırlıklı git, yazma alışkanlığı edin…). Her tavsiye **somut adımlara** ve onu uygulamayı sağlayan **araç sayfalarına** bağlanır. Tavsiye "ne ve neden"i, araç sayfası "nasıl"ı anlatır.
  3. **Akademik yazım:** Literatür taramasının ve makale yazımının adım adım nasıl yapıldığı.
  4. **Kocaeli Üniversitesi FBE:** Enstitünün yüksek lisans yönetmeliği, uygulama esasları ve tez yazım kılavuzunun **eksiksiz ve sade** anlatımı. Ensar bu bölümü **kendisi için** istiyor: PDF'leri okumak yerine kuralları buradan öğrenecek. Bu yüzden bu bölümde **doğruluk ve eksiksizlik, tasarımdan önce gelir** (bkz. Bölüm 4.1).
- **Hedef kitle:** Yüksek lisansa yeni başlayan, akademik araçları bilmeyen öğrenciler.
- **Sahibi:** Ensar Akbaş (GitHub: `ensarakbas77`). İletişim dili Türkçe. Kısa, net, adım adım ilerlemeyi sever.
- **Dil:** Yalnızca **Türkçe**. Çoklu dil altyapısı kurulmayacak.
- **Kaynak içerik:** `docs/kaynak-README.md`. claude.ai'de birlikte hazırlanan kişisel çalışma rehberi. Site içeriği buradan **uyarlanır, olduğu gibi kopyalanmaz** (bkz. Bölüm 6).

## 2. Teknoloji kararları

| Konu | Karar |
|---|---|
| Çatı | **Next.js 16**, App Router, **TypeScript**, `src/` klasörü (skill'deki `create-next-app` komutu) |
| Stil | **Tailwind CSS v4**. Tasarım değişkenleri skill'deki gibi `src/app/globals.css` içinde |
| İkonlar | `lucide-react` (skill) |
| İçerik | **MDX**, Next.js'in resmî paketi **`@next/mdx`** ile. Sayfa bilgileri her MDX dosyasında `export const meta = {...}` |
| Yayın | **Statik dışa aktarma** (`output: 'export'`) → **GitHub Pages**, GitHub Actions ile |
| Depo ve adres | `ensarakbas77/akademik-rehber` → `https://ensarakbas77.github.io/akademik-rehber/` (**proje sitesi**, alt yol: `/akademik-rehber`) |
| `basePath` | Skill'deki gibi **ortam değişkeniyle**: `NEXT_PUBLIC_BASE_PATH`. Yerelde boş (`/`), GitHub Actions'ta `/akademik-rehber` |
| Node.js | En az **v20.9** |
| Arka uç | **Yok.** Skill'deki "statik dışa aktarmanın yapamadıkları" tablosu geçerli |
| Kod kalitesi | ESLint (CLI ile) + Prettier + `prettier-plugin-tailwindcss` |

### `next.config.ts`
Skill'deki yapılandırma + MDX:

```ts
import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
};

const withMDX = createMDX({});
export default withMDX(nextConfig);
```

- `src/mdx-components.tsx` zorunlu (`@next/mdx` bunu `src/` klasöründe arar). MDX içindeki `h2`, `h3`, `a`, `img`, `table` gibi etiketler buradan skill bileşenlerine bağlanır.
- **Turbopack + MDX:** remark/rehype eklentisi eklenirse `createMDX` içinde **string adıyla** verilmeli. Mümkünse hiç eklenti kullanma (aşağıda başlık kimlikleri). **Tek istisna `remark-gfm`:** `@next/mdx` Markdown tablolarını kendiliğinden desteklemiyor, KOÜ ve araç sayfaları tabloya dayandığı için eklendi (`remarkPlugins: ["remark-gfm"]`).
- **Next 16.4 şablonu:** `create-next-app` Tailwind'i PostCSS ile değil `turbopack.rules` içindeki `@tailwindcss/turbopack` yükleyicisiyle bağlıyor. Bu kural `next.config.ts`'te kalmalı. Şablonun açtığı `cacheComponents` ve `partialPrefetching` ayarları statik site için gerekmediğinden kaldırıldı.
- **Windows'ta önekli derleme:** Git Bash `/akademik-rehber` yolunu Windows yoluna çevirir. `MSYS_NO_PATHCONV=1 NEXT_PUBLIC_BASE_PATH=/akademik-rehber npm run build` ya da PowerShell'de `$env:NEXT_PUBLIC_BASE_PATH="/akademik-rehber"; npm run build` kullan.
- `public/.nojekyll` (skill).

### Görseller ve linkler (skill'e ek)
- İç linkler her zaman `next/link`.
- `public/` içindeki dosyalara string yolla erişilecekse skill'deki **`asset()`** yardımcısı kullanılır.

### Yayın: `.github/workflows/deploy.yml`
```yaml
name: Deploy
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: false
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
        env:
          NEXT_PUBLIC_BASE_PATH: /akademik-rehber
      - uses: actions/upload-pages-artifact@v5
        with:
          path: ./out
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```
- Eylem (action) sürümlerini kurulumda güncel olanlarla kontrol et.
- GitHub'ın hazır "Next.js" Pages şablonu **kullanılmaz**. O şablon `basePath`'i kendisi ekler, ortam değişkeniyle birlikte çift önek olur (skill).
- GitHub'da *Settings → Pages → Source* = **GitHub Actions**.

## 3. Tasarım

Ana kurallar skill'de: tek vurgu rengi, nötr renkler, gradyan ve süs yok, `shadow-sm`'den büyük gölge yok, sakin geçişler, `rounded-lg` / `rounded-xl` / `rounded-full`, Inter + JetBrains Mono (`latin-ext` ile), anlamsal renk sınıfları (`bg-bg`, `text-muted`, `border-border`, `text-accent`…). Ham renk sınıfları (`text-gray-500`, `bg-blue-600`) kullanılmaz.

- **Vurgu rengi:** Genel vurgu skill'in mavisi. Rehber sayfalarında her bölümün kendi rengi var (Bölüm 3.1).
- **Arayüzde emoji yok.** Gerekli yerlerde `lucide-react` ikonları.
- **Ekran görüntüsü kullanılmaz** (Ensar'ın kararı, 6 Kasım 2026). Araçlar metin ve `Steps` ile anlatılır. Stok görsel de yok.
- **Pazarlama dili yok.** ("Akademik potansiyelini keşfet!" gibi cümleler yerine somut, sade Türkçe.)
- **"İkon + başlık + açıklama" üçlü kart ızgarası** her bölümde tekrarlanmaz. Kart, gerçekten listelenecek öğeler (araçlar, tavsiyeler) için kullanılır.

### 3.1 Skill'den bilinçli sapmalar (Ensar'ın isteği)

**Dokümantasyon yerleşimi, ekranın kenarları boş kalmadan.** Ensar'ın şikâyeti: "Yapay zekâ tasarımlarında sayfanın sağı ve solu çok boş kalıyor." Skill'deki `max-w-5xl` kapsayıcı tek sütunlu sayfalar içindir. Rehber sayfaları üç sütunlu bir düzende ekranı daha geniş kullanır:

| Ekran | Yerleşim |
|---|---|
| `xl` ve üstü (≥1280px) | **Sol kenar çubuğu** (~`w-64`, bölümler ve sayfalar) · **içerik** (ortadaki alanda, en fazla `54rem`, `2xl`'de `64rem`) · **sağda "Bu sayfada"** (~`w-56`, sayfa içi başlıklar) |
| `lg` (1024–1279px) | Sol kenar çubuğu + içerik. Sağ sütun gizlenir |
| `md` ve altı | Tek sütun. Sol menü, üst çubuktaki düğmeyle açılan bir çekmeceye dönüşür (skill'deki `MobileNav` erişilebilirlik kurallarıyla) |

- **Dış kapsayıcı tam genişlik** (`Container`: `w-full px-4 sm:px-6 lg:px-8`, en büyük genişlik yok). Ensar `max-w-[88rem]` ile de kenarların boş kaldığını söyledi (6 Kasım 2026). Üst çubuk, alt bilgi, ana sayfa ve rehber sayfaları aynı payı kullanır.
- Kenar sütunları ekranın kenarına yaslanır (sol `w-72`, sağ `w-60`). İçerik ortadaki alanda ortalanır; metin, kutular ve tablolar aynı genişlikte (`max-w-[54rem]`, `2xl`'de `64rem` ve 17px yazı).
- **Bölüm renkleri ve ikonları** (Ensar'ın isteği, "tasarım çok sade"): her `navigation.ts` grubunun bir `key`'i (`globals.css`'te `--sec-<key>`, açık ve koyu tema için ayrı, açıkta AA) ve bir `lucide-react` ikonu var. `SectionTheme`, rehber sayfalarında `--accent`'i o bölümün rengine çevirir: linkler, h2 çizgisi, adım numaraları, kutular, "Bu sayfada" o renkte. Sol menüde her grup başlığı kendi renginde ikonla, sayfalar altında girintili. Ana sayfadaki bölüm kartları ve "Tüm araçlar" kartları da bölüm renginde.

**Başlık kimlikleri ve "Bu sayfada":** `src/mdx-components.tsx` içinde `h2`/`h3` bileşenleri, skill'deki **`slugify`** ile ASCII kimlik üretir (ek rehype eklentisi gerekmez). "Bu sayfada" bir istemci bileşenidir. Sayfa yüklenince makaledeki `h2`/`h3` başlıklarını okur, okunan bölümü vurgular. Başlıklara `scroll-mt-20` verilir (yapışkan üst çubuk başlığı örtmesin).

### 3.2 Projeye özel bileşenler
Skill'deki temel bileşenlere ek olarak:

| Bileşen | Görev |
|---|---|
| `DocsLayout` | Üç sütunlu düzen (Bölüm 3.1) |
| `Sidebar` | `src/content/navigation.ts`'ten bölümler ve sayfalar, geçerli sayfa `aria-current="page"` |
| `Toc` | "Bu sayfada" listesi |
| `PrevNext` | Sayfa sonunda önceki/sonraki sayfa bağlantıları (sıra `navigation.ts`'ten) |
| `Steps` | Numaralı adımlar (araç kullanımı ve tavsiyeler için) |
| `ToolInfoBox` | Araç sayfasındaki "Bir bakışta" künye kutusu |
| `ToolLinkCard` | Tavsiye sayfasında ilgili araca giden kart. Sayfa henüz yoksa "Yakında" rozeti |
| `Checklist` | İşaretlenebilir maddeler (`localStorage`, `try/catch` içinde). **Yalnız KOÜ teslim öncesi kontrol listesinde** kullanılır |
| `ToolTable` | Tüm araçlar tablosu ve filtresi |
| `LastChecked` | "Son kontrol: Kasım 2026" (tarih `Intl.DateTimeFormat("tr-TR")` ile) |

## 4. Bilgi mimarisi (site haritası)

| Bölüm | Sayfalar |
|---|---|
| **Başlangıç** | Giriş (rehber nedir, kimin için, nasıl okunur, bölümler) · Kurulum yol haritası (hangi araç hangi sırayla) |
| **Yüksek lisansta yapılması gerekenler** | Okumaya erken başla · Makale nasıl okunur? · Kaynaklarını ve notlarını düzenli tut · Danışmanınla çalışmak · Konu seçimi ve araştırma planı · Kaliteli kaynak ve eleştirel okuma · Makale ve tez farkı · Yazma alışkanlığı · Takvimi önceden planla (sınavlar, başvurular) · Kendini kıyaslama |
| **Akademik yazım** | Literatür taraması adım adım (10 adım) · Özet ile karşılaştırmalı inceleme farkı · Seminer dersi: hazırlık ve sunum · Makalenin yapısı · Başlık, özet ve anahtar kelimeler · Dergi veya konferans seçimi · Gönderim ve hakem süreci · Hakem yorumlarına yanıt · Atıf ve akademik etik |
| **Kaynak bulma** | Arama sorgusu yazmak: AND, OR ve tırnak · Google Scholar ile arama · Semantic Scholar · IEEE Xplore · ResearchRabbit · Connected Papers · Unpaywall · Scopus ve Web of Science · Dergi indeksi, etki faktörü ve Q değeri |
| **Kaynak yönetimi** | **Zotero** (kurulum, Connector, koleksiyonlar, DOI ile ekleme, künye kontrolü, cümle düzeni, Word eklentisi ve APA, Better BibTeX ile Overleaf) · Zotero mu Mendeley mi? |
| **Not alma ve takip** | Notion'da literatür takip veritabanı (sütunlar, makale notu şablonu, görünümler) · Obsidian ile bağlantılı notlar |
| **Yazım** | Word + Zotero ile atıf · Overleaf ve LaTeX'e giriş (temel komutlar, AI ile LaTeX'e doğru yaklaşım) · Grammarly · QuillBot (doğru ve yanlış kullanım) |
| **Yapay zekâ araçları** | Elicit · Consensus · Perplexity · NotebookLM · AI ile tez/makale yazmak (YÖK etik rehberi, beyan, trafik ışığı modeli, iyi ve kötü prompt örnekleri) |
| **Akademik kimlik** | ORCID · Google Scholar profili · DergiPark · Semantic Scholar · IEEE hesabı · ResearchGate · TÜBİTAK ARBİS · YÖK Ulusal Tez Merkezi |
| **Ek** | Tüm araçlar (filtrelenebilir tablo) · Kaynaklar · Hakkında |
| **Kocaeli Üniversitesi FBE** | Ayrıntısı Bölüm 4.1'de. Kayıttan mezuniyete süreç, süreler, kayıt ve muafiyet, dersler ve not sistemi, danışman, tez konusu, yayın şartı, tez yazım kuralları, intihal ve teslim, savunma, mezuniyet, izin ve ilişik kesme, teslim öncesi kontrol listesi, SSS |

**Pilot sayfalar:** Önce **Zotero** (araç sayfası kalıbı) ve **Okumaya erken başla** (tavsiye sayfası kalıbı) uçtan uca bitirilir. Diğer sayfalar bu iki kalıbı izler. KOÜ bölümü kendi kural sayfası kalıbını kullanır (Bölüm 4.1).

### 4.1 Kocaeli Üniversitesi FBE bölümü

**Kaynak belgeler** (`docs/kaynaklar/kou/`, yayınlanmaz):

| Dosya | İçerik |
|---|---|
| `yl-yonetmelik.pdf` | KOÜ Lisansüstü Eğitim ve Öğretim Yönetmeliği (RG 18.09.2023). Tüm lisansüstü programları kapsar; sitede yalnız tezli YL hükümleri anlatılır |
| `yl-uygulama-esaslari-2026.pdf` | **Güncel** FBE Uygulama Esasları (yürürlük 2024-2025 güz, son değişiklik Senato 16.11.2026, dosya 9 Aralık 2026). Yeni sürüm için enstitünün Mevzuat sayfasına bak: https://fbe.kocaeli.edu.tr/sayfalar/mevzuat-015. Sitedeki bütün "Uygulama Esasları md." atıfları buna göre |
| `yl-uygulama-esaslari.pdf` | Eski FBE Uygulama Esasları (yürürlük 2021-2022 bahar). Yalnız karşılaştırma için, atıf verilmez |
| `tez-yazim-kilavuzu.pdf` | Tez yazım kılavuzu (dosya 28 Nisan 2026) |
| Enstitünün "Tez Teslim ve Kontrol Süreçleri" web sayfası | Teams, kontrol e-postası, mezuniyet evrakı. Rozet: `Enstitü süreç sayfası`. Adresi `src/content/kou.ts`'te |

**Bu bölümün özel kuralları:**
1. **Eksiksizlik:** Belgelerdeki her madde, her süre, her sayı (kredi, AKTS, not, oran, gün/ay/yarıyıl, sayfa ölçüsü, yazı boyutu…) sitede bir yerde yer almalı. Hiçbir hüküm "önemsiz" diye atlanmaz.
   - **Onaylı istisna:** Doktora, sanatta yeterlik, tıp, tezsiz YL ve yabancı uyruklu aday hükümleri kapsam dışı. Bunlar en fazla SSS'de tek cümleyle anılır. Liste `kapsam.md` §5'te.
2. **Doğruluk:** Hiçbir bilgi tahmin edilmez veya genel bilgiden tamamlanmaz. Belgede yazmıyorsa sitede de "belgede belirtilmemiş" denir. Okunamayan, belirsiz ya da belgeler arasında çelişen bir yer varsa sayfada açıkça işaretlenir ve Ensar'a bildirilir.
3. **Kaynak gösterme:** Her kural, kaynağıyla birlikte verilir: `Yönetmelik md. 12/3`, `Uygulama Esasları md. 5`, `Tez Yazım Kılavuzu s. 14`. Sitede bu, kuralın yanında küçük bir `Kaynak` rozeti olarak görünür.
4. **Sade dil, aynı anlam:** Mevzuat dili sadeleştirilir ama anlamı değişmez. "Olabilir" ile "zorundadır" farkı, istisnalar ve koşullar korunur. Anlamın kayabileceği kritik yerlerde kısa bir doğrudan alıntı verilebilir (resmî mevzuat metinleri telif koruması dışındadır).
5. **Güncellik:** Her sayfada belgenin tarihi veya son değişiklik tarihi gösterilir. Bölümün girişinde şu uyarı yer alır: "Bu sayfalar resmî metinlerin sadeleştirilmiş anlatımıdır. Bağlayıcı olan resmî metinlerdir, güncel sürümü enstitünün sitesinden kontrol edin." Resmî kaynak sayfalarına link verilir.

**Çalışma sırası (zorunlu):**
1. **Çıkarım:** Claude Code üç PDF'i baştan sona okur ve her biri için `docs/kou-notlar/` altında yapılandırılmış bir not dosyası çıkarır (`yonetmelik.md`, `uygulama-esaslari.md`, `tez-yazim-kilavuzu.md`). Notlar **madde madde** ve kaynak numaralı olur. PDF taranmış ve metin çıkmıyorsa sayfa görüntülerine bakarak okunur, okunamayan yer notta `[OKUNAMADI: s. X]` diye işaretlenir.
2. **Kapsam haritası:** `docs/kou-notlar/kapsam.md`. Her belgenin her maddesi → sitede hangi sayfada anlatılacak. Eşleşmeyen madde kalmamalı.
3. **Ensar'ın kontrolü:** Notlar ve kapsam haritası Ensar'a gösterilir. Onaydan sonra sayfalar yazılır.
4. **Sayfalar:** Kapsam haritasına göre yazılır. Bitince kapsam haritasındaki her madde işaretlenir.

**Kesin sayfalar** (kapsam haritasına göre, Ensar onayladı, 6 Kasım 2026). Hangi maddenin hangi sayfaya gittiği `docs/kou-notlar/kapsam.md`'de:

| Sayfa | Yol | İçerik |
|---|---|---|
| Genel bakış ve süreç haritası | `/kou-fbe/genel-bakis/` | Belge künyeleri, kısaltmalar, kayıttan mezuniyete adımlar, 2023 öncesi kayıtlılar uyarısı. Bölümün girişindeki uyarı burada |
| Önemli süreler ve sayılar | `/kou-fbe/sureler-ve-sayilar/` | Tüm süre, kredi, not ve oranların tek tabloda özeti, her satırda kaynak |
| Kayıt, muafiyet ve yatay geçiş | `/kou-fbe/kayit-ve-muafiyet/` | Kabul özeti, bilimsel hazırlık, özel öğrenci, yatay geçiş, muafiyet ve ders saydırma, kayıt yenileme |
| Dersler, kredi ve not sistemi | `/kou-fbe/dersler-ve-notlar/` | Ders yükü, BAT dersi, uzmanlık alan dersi, seminer, devam, notlar, ortalama, itiraz |
| Danışman | `/kou-fbe/danisman/` | Atanma, ölçütler, görevler, değişiklik, ikinci danışman |
| Tez konusu ve tez dönemi | `/kou-fbe/tez-konusu/` | Teze kayıt, Tez Konu Bildirim Formu, başlık kuralları, program süresi |
| Yayın şartı | `/kou-fbe/yayin-sarti/` | Makale, bildiri, patent ya da faydalı model; yazarlık koşulları; KOÜ FBE adresi; istenen belgeler |
| Tez yazım kuralları | `/kou-fbe/tez-yazim-kurallari/` | Kılavuzun tamamı. Uzunsa alt sayfalara bölünür |
| İntihal raporu ve tez teslimi | `/kou-fbe/intihal-ve-teslim/` | Benzerlik sınırları, ilk teslim belgeleri ve tarihi |
| Tez savunma sınavı | `/kou-fbe/savunma/` | Jüri, tarih aralığı, yüz yüze ve uzaktan, süre, kararlar ve sonrası |
| Mezuniyet | `/kou-fbe/mezuniyet/` | Son teslim, ciltli tez, USB, YÖK formu, diploma, erişim erteleme |
| İzin, öğrenime ara verme ve ilişik kesme | `/kou-fbe/izin-ve-ilisik-kesme/` | Mazeret, sağlık raporu, izinler, askerlik, kayıt sildirme, tüm ilişik kesme durumları |
| Teslim öncesi kontrol listesi | `/kou-fbe/teslim-kontrol-listesi/` | Belgelerden çıkan maddeler, `Checklist` ile etkileşimli |
| Sık sorulan sorular | `/kou-fbe/sss/` | Belirsiz ve çelişkili konular dahil; Ensar'ın sorularıyla büyür |

**Çelişkilerde tutum (onaylı):**

- İki hüküm de kaynak numarasıyla gösterilir.
- Yönetmelik önce yazılır.
- "Hangisinin uygulandığını enstitüye sorun" uyarısı konur.
- Sitede karar verilmez.

Liste `kapsam.md` §6'da.

**Kural sayfası şablonu:**
1. **Kısaca:** 3–5 maddelik özet
2. **Ayrıntılar:** Konu konu, sade anlatım. Her kuralın yanında `Kaynak` rozeti
3. **Süreler ve sayılar tablosu** (varsa)
4. **Dikkat:** `Callout` (warning) ile kaçırılması kolay koşullar ve istisnalar
5. **İlgili sayfalar** + `PrevNext`
6. Sayfa sonunda: kaynak belgeler ve tarihleri

Bu bölümün sayfaları da `src/content/navigation.ts`'e ayrı bir grup olarak eklenir. Kenar çubuğunda grup başlığı: **"Kocaeli Üniversitesi FBE"**.

### 4.2 Akademik yazım bölümü

- **Literatür taraması** sayfaları `docs/kaynak-README.md` → Bölüm 10'dan uyarlanır. Başlık "ödev" yerine genel tutulur ("Literatür taraması adım adım"). Ödev örneği (BTM535) kullanılmaz.
- **Makale yazımı** sayfaları kaynak README'de **yok**. Bunlar genel akademik bilgiyle yazılır, ama somut iddialar (dergi politikaları, standartlar, rehberler) güvenilir kaynaklarla doğrulanır ve sayfa sonunda kaynak gösterilir. Konular:
  - **Makalenin yapısı:** Giriş-Yöntem-Bulgular-Tartışma (IMRaD) düzeni ve her bölümün işlevi; mühendislik/bilgisayar bilimleri makalelerindeki yaygın varyasyonlar (ilgili çalışmalar, deneyler, sonuç)
  - **Başlık, özet ve anahtar kelimeler**
  - **Dergi veya konferans seçimi:** kapsam uyumu, Q değeri, indeksler, yayın süresi, açık erişim ücretleri, **yağmacı (predatory) dergilerden** kaçınma
  - **Gönderim ve hakem süreci:** kapak mektubu, editör ön değerlendirmesi, hakem değerlendirmesi, kararlar (kabul, küçük/büyük düzeltme, ret)
  - **Hakem yorumlarına yanıt:** madde madde yanıt mektubu, değişikliklerin gösterilmesi
  - **Atıf ve akademik etik:** intihal ve kendi kendinden intihal, yazarlık sırası, yapay zekâ beyanı (mevcut "AI ile tez/makale yazmak" sayfasına bağlanır)
- Bu sayfalar tavsiye sayfası şablonunu (Bölüm 4) izler: kısa özet, neden önemli, adımlar, ilgili araçlar (Zotero, Overleaf, Grammarly, Q değeri bulma).

### "Yüksek lisansta yapılması gerekenler" bölümünün içeriği

Kaynak: `docs/kaynak-README.md` → Gönderi 2 (ilk dönemde yapılmaması gereken 7 hata), Gönderi 4 ("keşke başlamadan bilseydim"), Bölüm 8 (ilk 30 gün planı). Hataları **olumlu, yapılacak bir tavsiye** olarak yaz ("her şeyi ilk dönemde öğrenmeye çalışma" → "önceliğini belirle").

| Sayfa | Ana fikir | Somut adımlar (örnek) | Bağlanacağı araç sayfaları |
|---|---|---|---|
| **Okumaya erken başla** | Tez dönemine okuma alışkanlığı olmadan girmek işleri zorlaştırır | Haftada en az 2 makale · makaleyi katman katman okumak (başlık-özet-şekiller-sonuç, sonra ayrıntı) · bilmediğin kavramları not etmek · makalenin nasıl yapılandırıldığını incelemek | Google Scholar (uyarılar), Semantic Scholar, ResearchRabbit, Notion |
| **Kaynaklarını ve notlarını düzenli tut** | Okunan makaleyi sonra bulamamak büyük zaman kaybı | Her makale için yazar, yıl, başlık, DOI, önemli bulgular · literatür takip tablosu · notları kendi cümlelerinle almak | Zotero, Notion literatür veritabanı, Obsidian |
| **Danışmanınla çalışmak** | Sadece yönlendirme beklemek gelişimi yavaşlatır | Görüşmeye soru listesi ve kısa notla gitmek · danışmanın ve bölüm hocalarının son yayınlarını incelemek · hocaların kendi çalışma alanlarına yakın konular isteyeceğini bilmek | Google Scholar (takip), ORCID |
| **Konu seçimi** | Araştırmadan konu seçmek risklidir, "atomu parçalamak" gerekmez | Önce okumak, sonra seçmek · literatürdeki boşlukları ("Eksik / Fırsat") not etmek · erişilebilir veri ve yöntem · mevcut yöntemi yeni bir probleme/veriye uygulamak | Notion ("Eksik / Fırsat" sütunu), ResearchRabbit, Connected Papers |
| **Kaliteli kaynak ve eleştirel okuma** | Her makale kaliteli, her araştırma güvenilir değildir | Dergi kalitesine bakmak (Q1/Q2) · yöntem, örneklem, ölçek, süre gibi etkenleri sorgulamak · mühendislik/AI için: veri seti, veri sızıntısı, baseline, metrik, kodun paylaşılıp paylaşılmadığı | Q değeri bulma, Scopus/WoS, SCImago |
| **Makale ve tez farkı** | Makale kısa ve tek katkıya odaklı, tez kapsamlı ve detaylı | Farkları tablo olarak göstermek · aynı projeyi birkaç kez baştan yapmanın ve ret almanın normal olduğunu anlatmak (öz-eleştiri) | Overleaf, Word + Zotero |
| **Yazma alışkanlığı** | Erken edinilen yazma alışkanlığı tezi kolaylaştırır | Her gün 20–30 dakika yazmak (okuma notları da sayılır) · yapay zekâyı yazar değil asistan olarak kullanmak | Overleaf ve LaTeX, AI ile yazım (etik) |
| **Takvimi önceden planla** | Yoğun dönemde sınava çalışmaya zaman kalmaz | ALES ve yabancı dil puanını erken almak (doktora, araştırma görevliliği ve burs başvurularında yeniden gerekebilir) · her okulun ve hocanın sisteminin farklı olduğunu baştan öğrenmek | TÜBİTAK ARBİS, YÖK Tez Merkezi |
| **Kendini kıyaslama** | Herkesin geçmişi, çalışma alışkanlığı ve hızı farklı | Kendi ilerlemeni takip etmek (haftada kaç makale, ne yazdın) · "yüksek lisans bir yarış değil, gelişim yolculuğu" fikri | İlk dönem kontrol listesi |

### Tavsiye sayfası şablonu

1. **Tek cümlelik özet:** tavsiyenin kendisi (ör. "Okumaya ilk dönemden başla.")
2. **Neden önemli?** 1–2 kısa paragraf
3. **Ne yapmalısın?** `Steps` ile numaralı, uygulanabilir adımlar
4. **Hangi araçlarla?** `ToolLinkCard` kartları (araç sayfası "nasıl"ı anlatır, burada tekrar edilmez)
5. `PrevNext`

Tavsiye ve akademik yazım sayfalarında işaretlenebilir kontrol listesi **yok** (Ensar'ın kararı, 6 Kasım 2026: site bir to-do listesi değil, "nasıl yapılır" rehberi). "İlk 30 gün planı" ve "İlk dönem kontrol listesi" sayfaları da bu yüzden kaldırıldı.

```ts
export const meta = {
  title: "Okumaya erken başla",
  description: "Tez dönemine okuma alışkanlığıyla gir: haftada iki makale, katman katman okuma, düzenli notlar.",
  category: "yapilmasi-gerekenler",
  relatedTools: ["google-scholar", "zotero", "notion", "researchrabbit"],
};
```

## 5. Araç sayfası şablonu

1. **Kısa tanım:** 1–2 cümle, ne işe yarar
2. **Bir bakışta:** `ToolInfoBox` → Kategori · Ücret/erişim · Platform · Hesap gerekli mi · Türkçe arayüz var mı · `LastChecked`
3. **Ne zaman kullanılır?** Hangi akademik iş için
4. **Kurulum:** `Steps`
5. **Uygulamalı kullanım:** gerçek bir senaryo (ör. "Bir makaleyi kaydedip Word'de APA ile atıf yapmak"), `Steps`
6. **İpuçları:** `Callout` (tip)
7. **Sık yapılan hatalar:** `Callout` (warning)
8. **İlgili araçlar ve sonraki adım** + `PrevNext`

```ts
export const meta = {
  title: "Zotero",
  description: "Ücretsiz kaynak yöneticisi: makaleleri kaydet, düzenle, Word ve LaTeX'te atıf yap.",
  category: "kaynak-yonetimi",
  pricing: "Ücretsiz (çevrimiçi depolama 300 MB)",
  lastChecked: "2026-11",
};
```

Araç listesi tek bir kaynaktan beslenir: **`src/content/tools.ts`** (ad, slug, kategori, kısa açıklama, ücret, resmî link, öncelik, sayfası var mı). Kenar çubuğu, ana sayfadaki öne çıkanlar, `ToolLinkCard` ve "Tüm araçlar" tablosu buradan üretilir.

## 6. İçerik kuralları

- **KOÜ belgeleri** (`docs/kaynaklar/kou/*.pdf`) için Bölüm 4.1'deki özel kurallar geçerli.
- **Kaynak:** `docs/kaynak-README.md` (yayınlanmaz). Siteye **taşınmayacaklar:**
  - "Ek A: Kurulum ve ilerleme günlüğü" (kişisel)
  - "Bölüm 11: BTM535 uygulama örneği" (ödeve özel)
  - Kişisel bilgiler: öğrenci numarası, kullanıcı adları, Notion linkleri, kişisel yayın örnekleri, danışman/hoca adları
- **Instagram gönderileri:** Gönderilerin metni birebir kopyalanmaz. Fikirler **kendi cümlelerimizle** ve konulara dağıtılmış olarak girer. Kaynak genel bir ifadeyle belirtilir ("sosyal medyada paylaşılan önerilerden derlenmiştir").
- **Fiyat, limit, sürüm bilgileri** sık değişir. Her araç sayfasında `lastChecked` olmalı. Yeni bilgi eklemeden önce **web'de doğrulanmalı**, uydurulmamalı.
- **Ton:** Sade, "sen" diliyle, uygulamalı. Teknik terimin ilk geçtiği yerde kısa açıklama.
- **Yapay zekâ ve etik:** Rehber, üretken yapay zekânın akademik yazımda **yazarın yerine geçmemesi** gerektiğini ve kurum/hoca kurallarına uyulmasını vurgular (YÖK 2024 etik rehberi).

### Ekran görüntüleri
Kullanılmaz (Ensar'ın kararı, 6 Kasım 2026).

## 7. Klasör yapısı (hedef)

```
akademik-rehber/
├── .claude/skills/static-site-frontend/SKILL.md
├── .github/workflows/deploy.yml
├── docs/                          # Yayınlanmaz
│   ├── kaynak-README.md           # Kaynak içerik
│   ├── kaynaklar/kou/             # yl-yonetmelik.pdf, yl-uygulama-esaslari.pdf, tez-yazim-kilavuzu.pdf
│   └── kou-notlar/                # Çıkarım notları + kapsam.md (Bölüm 4.1)
├── public/.nojekyll
├── src/
│   ├── app/
│   │   ├── layout.tsx             # lang="tr", yazı tipleri, ThemeScript, Header/Footer (skill)
│   │   ├── page.tsx               # Ana sayfa
│   │   ├── not-found.tsx          # Türkçe 404
│   │   ├── globals.css            # Tasarım değişkenleri (skill)
│   │   ├── baslangic/…
│   │   ├── yapilmasi-gerekenler/okumaya-erken-basla/page.mdx …
│   │   ├── akademik-kimlik/orcid/page.mdx …
│   │   ├── kaynak-bulma/…
│   │   ├── kaynak-yonetimi/zotero/page.mdx
│   │   ├── not-alma/…
│   │   ├── yazim/…
│   │   ├── yapay-zeka/…
│   │   ├── akademik-yazim/…       # Literatür taraması, makale yazımı
│   │   ├── kou-fbe/…              # Kocaeli Üniversitesi FBE bölümü
│   │   └── araclar/page.tsx       # Tüm araçlar
│   ├── components/
│   │   ├── layout/                # Skill: Header, Footer, Container, Section, ThemeToggle, ThemeScript, MobileNav
│   │   │                          # Proje: DocsLayout, Sidebar, Toc, PrevNext
│   │   └── ui/                    # Skill: Button, Card, Badge, Callout, CodeBlock
│   │                              # Proje: Steps, ToolInfoBox, ToolLinkCard, Checklist, ToolTable, LastChecked
│   ├── content/
│   │   ├── site.ts                # Site adı, açıklama, GitHub linki (skill)
│   │   ├── navigation.ts          # Kenar çubuğu ve sayfa sırası
│   │   ├── tools.ts
│   ├── lib/                       # asset.ts, cn.ts, slugify.ts (skill)
│   └── mdx-components.tsx
├── next.config.ts
└── CLAUDE.md
```

## 8. Yol haritası

| Faz | İş | Bitti sayılır |
|---|---|---|
| **0. Altyapı** | Skill'deki `create-next-app` komutu → `next.config.ts` (statik dışa aktarma + MDX) → `public/.nojekyll` → `deploy.yml` → boş bir ana sayfa ve bir deneme MDX sayfası | `npm run build` hatasız, `out/` içinde her rota için `index.html` ve `404.html` var. Push sonrası site `ensarakbas77.github.io/akademik-rehber/` adresinde açılıyor |
| **1. Kabuk ve tasarım sistemi** | Skill iş akışının 3. adımı: `globals.css` değişkenleri, yazı tipleri, `ThemeScript`/`ThemeToggle`, Header, Footer, MobileNav → proje bileşenleri: `DocsLayout`, `Sidebar`, `Toc`, `PrevNext` → `mdx-components.tsx` | Deneme MDX sayfası üç sütunlu düzende, açık ve koyu temada, 375px ve 1280px genişlikte düzgün |
| **2. Pilot sayfalar** | **Zotero** (araç kalıbı) + **Okumaya erken başla** (tavsiye kalıbı) ve gerektirdikleri bileşenler (`Steps`, `ToolInfoBox`, `ToolLinkCard`, `Checklist`, `Callout`) | İki sayfa uçtan uca bitti, diğer sayfalar için iki kalıp hazır |
| **KOÜ çıkarımı** (kod gerektirmez, Faz 0'dan bağımsız, istenen anda yapılabilir) | Bölüm 4.1 çalışma sırasının 1–3. adımları: üç PDF'ten `docs/kou-notlar/` notları + `kapsam.md` → Ensar'ın onayı | Notlar ve kapsam haritası hazır, Ensar onayladı |
| **3. İçerik** | Öncelik sırası: **1) Kocaeli Üniversitesi FBE** (Ensar'ın kendi kullanımı için en acil bölüm, KOÜ çıkarımı onaylandıysa) · 2) Yüksek lisansta yapılması gerekenler · 3) Akademik yazım · 4) Araç sayfaları (Bölüm 4 sırasıyla). Henüz yazılmamış araç sayfaları `ToolLinkCard`'da "Yakında" | Site haritasındaki tüm sayfalar dolu, kırık bağlantı yok, `kapsam.md`'deki her madde işaretli |
| **4. Etkileşim ve SEO** | Araç filtresi · arama (Pagefind, isteğe bağlı) · skill'deki `metadata` kuralları (`metadataBase: https://ensarakbas77.github.io/akademik-rehber/`), `sitemap.ts`, `robots.ts`, Open Graph görseli | Özellikler çalışıyor |
| **5. Kontrol** | Skill Bölüm 5'teki doğrulama listesinin tamamı + Lighthouse (performans, erişilebilirlik) + kırık link taraması | Yayına hazır |

**Şu anki durum (6 Kasım 2026):**

- **Faz 0 ve Faz 1 bitti**, push edildi, site yayında. Faz 1'de kabuk ve tasarım sistemi kuruldu: tema, Header/Footer, MobileNav (çekmece `createPortal` ile `body`'ye taşınır), `DocsLayout`, `Sidebar`, `Toc`, `PrevNext`, `mdx-components.tsx`, `navigation.ts` site haritası.
- **KOÜ çıkarımı (§4.1, çalışma sırası 1–3) bitti; Ensar kapsam haritasını onayladı.** Notlar `docs/kou-notlar/` altında.
- **KOÜ sayfaları (§4.1, çalışma sırası 4) yazıldı:** 14 sayfanın hepsi `src/app/kou-fbe/` altında, `navigation.ts` kesin listeye göre güncellendi, deneme sayfası kaldırıldı.
  - Yeni bileşenler: `Kaynak`, `Callout`, `Checklist`, `KouBelgeler` (`src/content/kou.ts` belge künyeleri).
  - `kapsam.md` §1–3 tablolarına "Durum" sütunu eklendi; her madde işaretli.
  - Bekleyenler: `/kaynaklar/` sayfası; karar 6 (AI sayfasında KOÜ kutusu) ve karar 7 (Zotero sayfasında KOÜ notu); YÖK Tez Merkezi sayfasına bağlantı. Bunlar o sayfalar yazılınca eklenecek.
  - Build, önekli build, tsc, lint ve iç link/çapa kontrolü temiz. Commit edilmedi.
  - KOÜ bölümü commit edildi ve yayında.
- **Faz 2 (pilot sayfalar) yazıldı:**
  - Sayfalar: `/kaynak-yonetimi/zotero/` (araç kalıbı) ve `/yapilmasi-gerekenler/okumaya-erken-basla/` (tavsiye kalıbı).
  - Bileşenler: `Steps`/`Step`, `Screenshot`, `ToolInfoBox`, `ToolLinkCard`/`ToolLinks`, `AdviceChecklist`, `LastChecked`. Veri: `src/content/tools.ts`, `src/content/checklist.ts`.
  - Tavsiye kontrol listeleri tek anahtarı (`checklist:ilk-donem`) paylaşır; "Temizle" yalnız o sayfanın maddelerini siler.
  - MDX'te henüz yazılmamış sayfaya giden link düz metin + "(yakında)" olarak görünür, sayfa `ready` olunca kendiliğinden link olur.
  - Zotero bilgileri 6 Kasım 2026'da web'de doğrulandı (Zotero 10, 300 MB ücretsiz depolama).
- **Faz 3 (içerik) başladı:**
  - "Yüksek lisansta yapılması gerekenler" bölümünün 9 sayfasının hepsi yazıldı (kaynak: `docs/kaynak-README.md` Gönderi 2 ve 4, Bölüm 6 ve 8). Maddeleri `checklist.ts`'te, sayfa sonunda `DerlemeNotu`.
  - `tools.ts`'e ORCID, Scopus/WoS, TÜBİTAK ARBİS, YÖK Tez Merkezi eklendi (yalnız ad, açıklama, resmî site; ücret bilgisi yok).
  - "Akademik yazım" bölümünün 8 sayfası yazıldı (`src/app/akademik-yazim/`). Literatür taraması sayfaları README Bölüm 10'dan (BTM535 örneği olmadan); makale sayfaları web'de doğrulanan kaynaklarla (ICMJE, COPE, YÖK Bilimsel Araştırma ve Yayın Etiği Yönergesi, Think. Check. Submit., Taylor & Francis, Elsevier, Springer Nature, Frontiers), sayfa sonunda "Kaynaklar" ve `LastChecked`. Bu sayfaların kontrol listeleri ilk dönem listesine katılmaz: her sayfa kendi `Checklist` kimliğini (`yazim-*`) kullanır. `tools.ts`'e IEEE Xplore ve Grammarly eklendi.
  - Araç sayfaları: "Akademik kimlik" (8) ve "Kaynak bulma" (8) grupları yazıldı. Bilgiler 6 Kasım 2026'da web'de doğrulandı, `tools.ts`'te ilgili araçlara `info` eklendi. İkisi de yayında.
  - "Zotero mu Mendeley mi?", "Not alma" (Notion, Obsidian) ve "Yazım" (Word + Zotero, Overleaf ve LaTeX, Grammarly, QuillBot) sayfaları yazıldı; bilgiler 6 Kasım 2026'da web'de doğrulandı. `tools.ts`'e QuillBot eklendi. Not: Grammarly artık Türkçe metinlerde de öneri veriyor (kaynak README eskimiş). Karar 7'deki KOÜ notu Word + Zotero sayfasında.
  - MDX dosyalarına toplu `prettier --write` uygulama: metni yeniden sarar. Yalnız `.ts`/`.tsx` dosyalarını biçimlendir.
  - "Yapay zekâ araçları" (Elicit, Consensus, Gemini Notebook, AI ile yazım) yazıldı. NotebookLM'in adı 16 Temmuz 2026'da Gemini Notebook oldu; sayfa yolu `/yapay-zeka/notebooklm/` olarak kaldı. AI ile yazım sayfası YÖK'ün Mayıs 2024 etik rehberinin metnine dayanıyor ve karar 6'daki KOÜ kutusunu içeriyor.
- **Faz 3 bitti:** Başlangıç sayfaları (Kurulum yol haritası, İlk dönem kontrol listesi, İlk 30 gün planı) ve Ek sayfaları (Tüm araçlar, Kaynaklar, Hakkında) yazıldı. `navigation.ts`'teki bütün sayfalar `ready`. `kapsam.md`'de bekleyen madde kalmadı (KAY sayfası `/kaynaklar/`).
- **Faz 4 bitti:**
  - Ana sayfa yeniden yazıldı (ne, kimin için, nereden başlanmalı, bölümler, KOÜ kutusu).
  - Yeni bileşenler: `IlkDonemListesi` (`checklist.ts`'teki bütün tavsiye maddeleri, sayfalarla aynı `localStorage` anahtarı) ve `ToolTable` (kategori filtresi, `tools.ts`'ten).
  - SEO: `metadataBase` yalnız alan adı (`https://ensarakbas77.github.io`); Next `basePath`'i görsel yollarına kendisi ekliyor, tam adres verilince önek iki kez yazılıyordu. `site.url` tam adres; `sitemap.ts` ve `robots.ts` ondan üretiliyor. Open Graph görseli `src/app/opengraph-image.png` (Pillow ile, Segoe UI).
  - Arama (Pagefind) eklenmedi (isteğe bağlıydı).
- **Faz 5 (kontrol) yapıldı:** build, önekli build ve önek taraması, tsc, lint, iç link/çapa kontrolü (68 sayfa) temiz; yeni sayfalarda 375px'te taşma yok. Lighthouse (yerel, masaüstü değil varsayılan mobil): ana sayfa, Zotero ve Tüm araçlar için performans 99-100, erişilebilirlik 100, SEO 100, en iyi uygulamalar 96-100.
  - Bilinen sorun: Next 16 statik dışa aktarmada sayfa önden yüklemesi `__next.<yol>.__PAGE__.txt` dosyasını istiyor, dosya ise iç içe klasörde (`__next.<bölüm>/<sayfa>/__PAGE__.txt`). İstek 404 veriyor ve konsola hata düşüyor; sayfa geçişi yine çalışıyor. Next güncellemesinde tekrar kontrol et.
  - Açık ve koyu temanın göze dayalı kontrolü bu oturumda yapılamadı (önizleme paneli gizliydi); yalnız ham renk sınıfı taraması temiz.
- **Ensar'ın geri bildirimiyle yapılanlar (6 Kasım 2026):**
  - Ekran görüntüleri kaldırıldı (`Screenshot` bileşeni, `docs/ekran-goruntuleri.md`).
  - "İlk 30 gün planı" ve "İlk dönem kontrol listesi" sayfaları, tavsiye ve akademik yazım sayfalarındaki kontrol listeleri, `AdviceChecklist`, `IlkDonemListesi` ve `checklist.ts` kaldırıldı. KOÜ teslim öncesi kontrol listesi kaldı.
  - Alt bilgideki "Kaynak kodu GitHub'da" kaldırıldı; üst çubuktaki GitHub bağlantısına logo eklendi (`src/components/icons/github.tsx`, lucide marka ikonlarını kaldırdığı için SVG).
  - Tam genişlik düzen, bölüm renkleri ve ikonları, belirgin sol menü başlıkları (Bölüm 3.1). Ana sayfa yeniden düzenlendi: "İlk hafta" kutusu ve renkli bölüm kartları.
  - Rehber sayfaları tek ortak düzene taşındı: `src/app/(rehber)/` rota grubu, tek `layout.tsx` (adresler değişmedi). Eskiden her bölümün kendi `layout.tsx`'i vardı; bölümler arasında geçince sol menü yeniden çiziliyor ve en üste kayıyordu. Yeni bölüm klasörü `(rehber)` içine açılır, kendi `layout.tsx`'i olmaz. `SidebarScroll`, sayfa ilk açıldığında menüyü geçerli sayfaya kaydırır.
- **Seminer sayfası (12 Kasım 2026):** `/akademik-yazim/seminer/`. Kaynak: bir Instagram gönderisi (kendi cümlelerimizle, `DerlemeNotu`) + sunum rehberleri (UNSW, Southampton, UCSD) + KOÜ kuralları (Yön. md. 21/1, UE md. 15). KOÜ seminer metni başlıkları (Başlık, Özet, Giriş, Kaynak Araştırması, Sonuç/Değerlendirme) genel önerilen yapıdan ayrı bir kutuda. Konu seçimi, literatür taraması ve etik ayrıntıları tekrar edilmedi, ilgili sayfalara bağlandı.
- **Makale okuma sayfası (12 Kasım 2026):** `/yapilmasi-gerekenler/makale-nasil-okunur/`. Kaynak: Ensar'ın "Okuma ve YDS" notlarının Bölüm A'sı (ödeve özel örnekler ve YDS bölümü alınmadı) + Keshav (2007) ve Coxhead (2000), ikisi de Crossref'ten doğrulandı. Üçüncü geçiş süresi Keshav'ın metnine göre düzeltildi (yeni başlayan 4-5 saat, deneyimli 1 saat). Instagram kaynaklı olmadığı için `DerlemeNotu` yok, sonunda Kaynaklar listesi var. "Okumaya erken başla"daki katman katman okuma adımı kısaltılıp bu sayfaya bağlandı.
- **Dergi indeksi ve etki faktörü (17 Kasım 2026):** `/kaynak-bulma/q-degeri/` genişletildi ve adı "Dergi indeksi, etki faktörü ve Q değeri" oldu (URL aynı). Eklenenler: Master Journal List ile SCI-E kontrolü, JCR profilinde Edition, Category, Journal Impact Factor ve JIF Quartile adımları, yayıncı sayfasında hızlı bakış, CiteScore ve sahte etki faktörü uyarısı. 2024'ten beri ESCI dergilerinin de JIF ve çeyrek aldığı not edildi. Adımlar MJL'de ve Ensar'ın JCR ekranında doğrulandı.
- **Ana sayfa ve Giriş (17 Kasım 2026):** Ensar haftalık plan dilini istemiyor ("1. hafta şunu, 2. hafta bunu"). Ana sayfadaki "İlk hafta" kutusu kalktı; ana sayfa kısa bir giriş, "Rehbere başla" ve "Tüm araçlar" butonları ve altında bölüm kartları. "Rehbere başla" yeni `/baslangic/giris/` sayfasına gider; menüde "Ana sayfa" yerine "Giriş" var, okuma oradan Sonraki bağlantılarıyla sürer. Kurulum yol haritasında hafta başlıkları "En başta" ve "Ardından" oldu. Alışkanlık önerileri ("haftada 2 makale", "her gün 20-30 dakika yaz") Ensar'ın isteğiyle kaldı.
- **Sadeleştirme ve Perplexity (26 Kasım 2026):** Sol menüde yalnızca okunan sayfanın bölümü açık gelir, diğer bölümler başlığa tıklanınca açılır (`sidebar.tsx`). Takip tablosunun sütunları yalnızca "Kaynaklarını ve notlarını düzenli tut"ta; "Okumaya erken başla", Zotero ve "Makale nasıl okunur?" oraya bağlanıyor. Akademik kimlikteki sayfanın menü adı "Semantic Scholar yazar sayfası". "Konu seçimi"ne editoryal ve yorum yazıları adımı eklendi (Instagram, kendi cümlelerimizle). Yeni sayfa `/yapay-zeka/perplexity/` (resmî yardım sayfalarından doğrulandı; akademik kaynak filtresi ve Türkçe arayüz doğrulanamadığı için yazılmadı). Ensar'ın kararı: öğrenci e-postası lisansları (SPSS, MATLAB, Canva, Adobe, Autodesk, Figma vb.) ve akademik olmayan profesyonel yazılımlar siteye eklenmeyecek.
- **Yapay zekâ istemleri (26 Kasım 2026):** Instagram'dan gelen "Akademide Yapay Zekâ Kullanım Rehberi" PDF'i incelendi. Etik kurallar, aşamalar ve "yerine değil yanında" ayrımı "AI ile tez ve makale yazmak" sayfasında zaten vardı; yalnızca yeni olan aşamalara göre istem örnekleri (kavram haritası, anla/eleştir/konumlandır, araştırma sorusunu ve argümanı sınama, not sınıflandırma, taslak geri bildirimi, jüri gözüyle son kontrol) kendi cümlelerimizle aynı sayfaya eklendi. "Makale nasıl okunur?"dan bu istemlere bağlantı var. PDF'teki ChatGPT, Claude ve DeepL Write için ayrı sayfa açılmadı; PDF'in sonundaki kişisel iletişim ve danışmanlık bilgileri alınmadı.
- **Araştırma planı (1 Aralık 2026):** Instagram'daki "Teze başlamadan önce bilinmesi gerekenler" görselinin 15 maddesi karşılaştırıldı; eksikler yeni sayfa açmadan `/yapilmasi-gerekenler/konu-secimi/` sayfasına "Konudan araştırma planına" bölümü olarak eklendi (daraltma, problem, soru ve hipotez, yöntem, veri planı, izinler). Sayfanın adı "Konu seçimi ve araştırma planı" (URL aynı). Danışman sayfasına düzenli görüşme adımı eklendi. Veri analizi yazılımları eklenmedi. Perplexity'nin doğrulanmamış hesap bilgisi düzeltildi; eskimiş "anlatılacak" ifadeleri güncellendi.
- **Arama sorgusu (3 Aralık 2026):** Yeni sayfa `/kaynak-bulma/arama-sorgusu/` (Kaynak bulma bölümünün ilk sayfası): AND, OR, NOT, tırnak, parantez ve `*`; sorguyu adım adım kurma; Google Scholar, Scopus, Web of Science ve ScienceDirect yazım farkları ve örnek sorgular. Bilgiler resmî yardım sayfalarından doğrulandı (WoS yardımı artık `webofscience.zendesk.com` adresinde). Doğrulanamayanlar yazılmadı: ScienceDirect'te operatör sınırı ve `*`, Scholar'da `source:`/`intitle:`, WoS filtre adları. Örnek konu, Ensar'ın tez konusu yerine "Konu seçimi" sayfasındaki akciğer röntgeni örneği. Google Scholar, Scopus ve WoS ile Literatür taraması sayfalarından bağlantı var.
- **Ana sayfa girişi ve logo (3 Aralık 2026):** Ensar girişin boş göründüğünü söyledi; ilk denemedeki durak kartlarını beğenmedi. Son hâli:
  - Logo: mavi zemin üzerinde açık kitap ve ayraç (`src/components/icons/logo.tsx`, renkler `--sec-*` değişkenlerinden). Üst çubukta ve ana sayfa başlığının yanında. Sekme simgesi `src/app/icon.svg` (aynı çizim, sabit renkler).
  - Giriş üst çubuğa yakın (`pt-6`). Sağda çizim: kitap yığını, kep, açık kitap, büyüteç, "AND", "Q1", "[1]" etiketleri (`src/components/home/hero-illustration.tsx`, süs amaçlı SVG, açık ve koyu temaya uyuyor). Metnin altında sayfa ve araç sayısı (`readyPages` ve `tools`'tan otomatik) ve "Ücretsiz, üyelik yok".
  - Bölümler kart ızgarası yerine satır listesi: numara, bölüm renginde yuvarlak ikon, başlık, açıklama (mobilde iki satır), sayfa sayısı ve ok. Üzerine gelince solda renkli çizgi.
  - Mobilde üst çubuktaki "GitHub" yazısı gizli (yalnız ikon), yoksa 320 px'te taşıyordu.
- **Danışmana e-posta ve renkli işaretleme (5 Aralık 2026):** Instagram'daki "danışmana e-posta yazarken 7 hata" gönderisi (Ensar'ın çözümlediği metin) kendi cümlelerimizle ve olumlu tavsiye olarak "Danışmanınla çalışmak" sayfasına "Danışmanına e-posta yazarken" bölümü oldu: net tarih, özürsüz giriş, bakılacak yer, dosya adı, görünür düzeltmeler, konulu görüşme isteği, 7-10 gün sonra hatırlatma ve hepsini birleştiren örnek e-posta. "Makale nasıl okunur?"daki renk tablosu "Renklerle işaretle" alt bölümüne genişletildi: standart renk kodu olmadığı, yalnızca vurgulamanın düşük yararlı olduğu (Dunlosky ve ark. 2013, Crossref'te doğrulandı), renk anahtarı (ne zaman kullanılır, ipucu ifadeler, nereye taşınır), üç adım ve Zotero'da Add Note from Annotations ile Show Annotation Colors (Zotero belgelerinde doğrulandı). Okuma sırası (Abstract, Conclusion, Introduction...) sayfada zaten vardı.
- **Literatür matrisi (10 Aralık 2026):** Ensar'ın gördüğü bir "literatür matrisi" Excel'i değerlendirildi. Yeni sayfa açılmadı; "Kaynaklarını ve notlarını düzenli tut" sayfasındaki takip tablosu adımı kısaltıldı ve sayfaya "Literatür matrisi" bölümü eklendi: ne olduğu (literature review / synthesis matrix), üç sütun grubu (künye ve takip, içerik, konuna özgü) Türkçe adları, İngilizce karşılıkları ve açıklamalarıyla, Problem / Sınırlılık / Eksik farkı, kurma adımları (az sütun, sütun tanımı, açılır liste, kısa hücre, süz ve say, matristen metne), kurgusal akciğer röntgeni örneği. Sütun örneklerinde Ensar'ın konusu kullanılmadı. Kaynaklar: SJSU ve Stanford yazma merkezi sayfaları, Microsoft ve Google açılır liste yardımı. Makale okuma sayfasındaki renk tablosunun sütun adları yeni adlara uyarlandı; Özet ve karşılaştırmalı inceleme ile Literatür taramasından bağlantı var.
- **Literatür matrisi şablonu (10 Aralık 2026):** Aynı bölüme indirilebilir Excel şablonu eklendi: `public/sablonlar/literatur-matrisi.xlsx` (Matris, Nasıl kullanılır ve Listeler sayfaları, Matris ile açılır; yönerge ve sütun tanımları Ensar'ın isteğiyle tek sayfada; üç kurgusal örnek satır, açılır listeler, filtre, sabit başlık). Dosya `scripts/literatur-matrisi-sablonu.py` ile üretilir (openpyxl); sayfadaki sütunlar değişirse betiği güncelle ve yeniden çalıştır. İndirme kartı yeni `DownloadCard` bileşeni (`asset()` ile basePath önekli, MDX'te importsuz).
- **Notion ve bozuk listeler (10 Aralık 2026):** Notion sayfasının sütunları literatür matrisiyle aynı yapıya getirildi: künye ve takip, içerik, konuna özgü ve isteğe bağlı Notion'a özgü yardımcı sütunlar, her biri Notion türüyle (Veri seti ve Değerlendirme ölçütleri Multi-select). Görünümlere "Matris" tablo görünümü eklendi (Property visibility, Group, Freeze up to column, Wrap text; Notion yardım sayfalarında doğrulandı). "Excel mi Notion mu?" paragrafı eklendi; matris bölümü ile Notion sayfası birbirine bağlı. Eski toplu prettier yüzünden Notion, Obsidian, Zotero mu Mendeley mi, Grammarly, QuillBot, Overleaf ve Word + Zotero sayfalarındaki kutularda tek paragrafa dönmüş listeler yeniden liste yapıldı; Overleaf'teki bozulmuş iki LaTeX kodu (`\input{bolumler/giris}`, `\documentclass[12pt,draft]{report}`) düzeltildi.
- **Alıntı ve aktaran atıf (13 Aralık 2026):** Instagram'daki "makale yazarken nasıl alıntı yapılır?" gönderisi (aktaran alıntıdan kaçınmak, Giriş'teki cümlelerin başkalarına ait olması, orijinal metin + kaynakça + DOI'yi birlikte not almak, "AKT." işareti) kendi cümlelerimizle "Atıf ve akademik etik" sayfasına "Alıntı, yeniden ifade ve aktaran atıf" bölümü olarak eklendi: üç yolun tablosu, "Bilgi kimin?" alt bölümü, kurgusal örnek, dört adım, KOÜ kutusu (kılavuzda aktaran atıf örneği yok). Gönderinin "yazarın fikirleri Tartışma'da" ifadesi Yöntem, Bulgular ve Tartışma olarak genişletildi; Tartışma'daki karşılaştırma cümleleri için uyarı var. Kurallar APA Style (Paraphrases, Quotations, Secondary sources) ve TÜBİTAK APA 7 atıf kılavuzundan ("aktaran") doğrulandı. Sayfaya `DerlemeNotu` eklendi.
- **LinkedIn'deki üç yazı (20 Aralık 2026):** Kendi cümlelerimizle ve mevcut sayfalara dağıtılarak eklendi. "Konu seçimi"ne "Bulduğun şey gerçekten bir boşluk mu?" (az çalışılmış ile önemsiz, kapsamlı tarama, güncel gerekçe, problem ile boşluk farkı tablosu, boşluğu literatüre dayandırma ve çelişkili bulgular). "Okumaya erken başla"ya "Konun belliyse nereden başlamalı?" (güncel sistematik derlemeler, kaynakçadan öncü çalışmalar, son yıllardaki ampirik çalışmalar, geriye ve ileriye kartopu, kronolojik değil probleme göre okuma; Snyder 2019 ve Wohlin 2014 Crossref'te doğrulandı). "Makale ve tez farkı"na "Birkaç tezi incele" ve "Bir tez savunmasını izle" adımları (KOÜ'de savunma dinleyicilere açık). Matristeki "Boşluklara bak" maddesine çelişkili bulgular eklendi; Literatür taramasından okuma haritasına bağlantı var. Yazılardaki "Jamovi/SPSS veya nitel analiz aracı öğren" maddesi Ensar'ın kararı gereği (veri analizi yazılımları eklenmiyor) alınmadı.
- **LinkedIn "size sadece tez yazmayı öğretmeyecek" yazısı (21 Aralık 2026):** Motivasyon yazısı olduğu için ayrı sayfa açılmadı. Rehberde olmayan iki fikir "Kendini kıyaslama" sayfasına somut adım olarak eklendi: "Belirsizliği sürecin parçası say" ve "Başarıyı yalnızca kabulle ölçme". Zaman yönetimi, sabır ve baştan yapma zaten başka sayfalarda vardı; "hayal, keşif" maddeleri uygulanabilir bir tavsiye içermediği için alınmadı.
- **LinkedIn "Literatürü tara. Nasıl?" yazısı (22 Aralık 2026):** Dört adımı da rehberde zaten vardı (Okumaya erken başla, Özet ve karşılaştırmalı inceleme, matris). Yalnız kısa kalan nokta açıldı: "Özet ve karşılaştırmalı inceleme"ye "Destekleyen ve çelişen bulguları ayır" adımı (çelişkinin nedenini veri, yöntem, ölçüt ve koşullarda arama, kurgusal örnek, kendi araştırmana bağlama).
- **Instagram: tez önerisi farkı ve savunma hazırlığı (22 Aralık 2026):** Yeni sayfa "Tez savunmasına hazırlık" (`akademik-yazim/tez-savunmasi`): bir iki ay önce, sunumu kurma, sık sorulan jüri soruları, savunma günü, soruları yanıtlama; Edinburgh, Reading, Imperial, RIT ve MSVU rehberleriyle doğrulandı. Gönderideki "tartışmaya yer verme" ve "30 dakika" kesin kural gibi yazılmadı (alana ve enstitüye göre değişir). Slayt ve prova ayrıntısı tekrar edilmedi, seminer sayfasına bağlandı. "Konu seçimi"ne "Yüksek lisans ve doktora tezi arasındaki fark" bölümü eklendi (Lisansüstü Eğitim ve Öğretim Yönetmeliği md. 6, 15, 21, Resmî Gazete'den doğrulandı). KOÜ savunma ve "Makale ve tez farkı" sayfalarından bağlantı var.
- **Seminer sayfası genişletildi (23 Aralık 2026):** Ensar'ın isteğiyle seminerde genel olarak nelere dikkat edilir ve nasıl sunulur anlatıldı (kendi seminer notlarındaki örnekler kullanılmadı). Eklenenler: önce seminer izlemek, konuyu üç soruyla sınamak, ana mesajı yazmak, 15 dakikalık örnek akış (12 dakika içerik, 3 dakika pay; öneri olarak yazıldı), slaytta kaynak göstermek, "6. Sunumu anlat" ve soru türleri. "Soruları yanıtla" 7. bölüm oldu; `#4-sunumu-hazirla` ve `#5-prova-yap` çapaları aynı (savunma sayfası bağlanıyor). "5 dakikada 400 kelime" ölçüsü kaynaklar arasında tutmadığı için yerine slayt başına yaklaşık bir dakika yazıldı. Kaynaklar: Bourne 2007, Naegle 2021, Reading, Newcastle, ANU, PolyU, Sheridan.
- **LinkedIn "10 temel beceri" yazısı (25 Aralık 2026):** Yeni sayfa ve kontrol listesi açılmadı; on maddeden beşi (araştırma mantığı, okuma, kaynak tarama, kaynakça yönetimi, eleştirel düşünme) zaten vardı. Eksikler mevcut sayfalara eklendi: "Yazma alışkanlığı"na "Bir paragraf nasıl kurulur?" ve "Argüman kurmak" (UNC Writing Center), "Takvimi önceden planla"ya "Haftanı dengeli kur" (Washington ve Kansas üniversiteleri), "Kendini kıyaslama"ya "Başkalarının deneyiminden öğren" adımı, "Word + Zotero"ya "Tez gibi uzun bir belgeyi Word'de kurmak" (stiller, içindekiler, resim yazısı, çapraz başvuru; Türkçe menü adları Microsoft yardımından doğrulandı). MaxQDA ve Jamovi, Ensar'ın kararı gereği alınmadı.
- **LinkedIn "özetlemek ile sentezlemek" yazısı (28 Aralık 2026):** Ana fikir "Özet ve karşılaştırmalı inceleme"de zaten vardı. Aynı sayfaya üç küçük ekleme yapıldı: "sentez" terimi, aynı üç kurgusal çalışmanın liste ve sentez olarak yazıldığı örnek (literatür matrisindeki çalışmalar) ve "Yazdıktan sonra dört soru". UNC ve Stanford kaynakları eklendi.
- **KOÜ bölümü yeni Uygulama Esaslarına göre düzeltildi (28 Aralık 2026):** Enstitünün sitesinde 2023 Yönetmeliğine göre yazılmış yeni bir Uygulama Esasları bulundu; sitedeki metin 2021-2022 sürümüne dayanıyordu. 14 KOÜ sayfası, Kaynaklar, seminer ve savunma hazırlığı sayfaları yeni maddelere göre güncellendi.
  - Kalkan kurallar: 3 yarıyılda bitirme, seminer metninin 1 ayda gönderilmesi ve zorunlu başlıkları, muafiyette 10 iş günü ve 5 akademik yıl sınırı, "3 ya da 5" kişilik jüri. Yeni başlıklar: tez başlığı kuralları, tezin derleme olamayacağı, en az beş bölüm, faydalı model, son teslimde ikinci benzerlik kontrolü.
  - Enstitünün süreç sayfası dördüncü kaynak olarak eklendi (Teams, `fbetezkontrol` e-postası, mezuniyet evrakı).
  - Kılavuz tarafında: kapak ölçüleri ve Şekil 3.1–3.3 görüntüden okundu, sayfa numarası atıfları düzeltildi.
  - Geçerli çelişkiler `kapsam.md` §6.1'de (patent, danışman adı, rapor süresi, tezi jüriye kim gönderir, nüsha sayısı ve dijital teslim).  - **Aralık 2026 sürümü:** Mevzuat sayfasındaki 9 Aralık 2026 tarihli dosya, Ocak sürümüyle satır satır karşılaştırıldı ve 16 Kasım 2026 Senato değişiklikleri işlendi: işlemler BYS üzerinden, seminer yoklaması SYS'de, dinleyiciler de yüz yüze, seminer sonrası form kuralı iptal, tez konusu formu BYS'den, bazı belgelerin imzalı nüshası ayrıca teslim. Yönetmelik ve kılavuz dosyaları enstitününkiyle birebir aynı (SHA-256). Süreç sayfası hâlâ Teams'i anlatıyor (çelişki olarak işaretli). Enstitünün Formlar sayfası hata veriyor.
- **Menü sırası (28 Aralık 2026, Ensar onayladı):** Bilgi veren bölümler üstte, araçlar ortada, Ek ve en altta KOÜ. Sıra `navigation.ts`'te; Giriş sayfasındaki tablo ve Bölüm 4 tablosu aynı sırada. Sayfa adresleri değişmedi.
- **Word tez iskeleti (31 Aralık 2026):** KOÜ FBE Tez Yazım Kılavuzu'na göre boş bir Word tezi hazırlandı. Ensar'ın kararı: kendisinde kalacak, siteye ve depoya eklenmeyecek. Dosya ve üreten betik `docs/kisisel/` içinde (gitignore'da).
- **Bekleyen:** Yok.

## 9. Çalışma kuralları (Claude için)

- Adım adım ilerle. Her fazın sonunda Ensar'a ne yapıldığını kısaca göster, **onay almadan bir sonraki faza geçme.**
- Tasarım veya kurulum işinden önce skill'i oku. Sayfa yapmadan önce kabuğu kur (skill iş akışı).
- Paket eklemeden önce gerçekten gerekli mi düşün. Az bağımlılık tercih edilir.
- Her anlamlı değişiklikten sonra skill Bölüm 5'teki doğrulamayı yap. En azından `npm run build` (`out/` oluşmalı) ve `NEXT_PUBLIC_BASE_PATH=/akademik-rehber npm run build` ile önek kontrolü. `npm run dev`'in çalışması tek başına yeterli değil.
- Araçlarla ilgili bilgiyi (fiyat, özellik, menü yolları) uydurma. Kaynak README'de yoksa ya da eskimiş olabilirse web'de doğrula, `lastChecked` güncelle.
- Commit mesajları kısa ve Türkçe olabilir. Ensar istemeden push yapma.
- Faz ilerledikçe bu dosyadaki **"Şu anki durum"** satırını güncelle.
