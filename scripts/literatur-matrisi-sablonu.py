"""Literatür matrisi Excel şablonunu üretir.

Çıktı: public/sablonlar/literatur-matrisi.xlsx (sitede indirilebilir).
Sütunlar "Kaynaklarını ve notlarını düzenli tut" sayfasındaki Literatür
matrisi bölümüyle aynı; sayfa değişirse bu betiği de güncelle ve yeniden çalıştır:

    python scripts/literatur-matrisi-sablonu.py
"""

from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

CIKTI = Path(__file__).resolve().parent.parent / "public" / "sablonlar" / "literatur-matrisi.xlsx"
SATIR_SAYISI = 300  # açılır listelerin uygulanacağı veri satırı sayısı

FONT = "Arial"
GRUPLAR = {
    "kunye": ("Künye ve takip", "E2E8F0", "475569"),
    "icerik": ("İçerik", "DBEAFE", "1D4ED8"),
    "ozgu": ("Konuna özgü", "DCFCE7", "15803D"),
    "not": ("", "F1F5F9", "475569"),
}

# (sütun adı, İngilizce karşılığı, ne yazılır, grup, genişlik)
SUTUNLAR = [
    ("Yazar (yıl)", "Authors, Year", "İlk yazar ve yıl: Yılmaz vd. (2024)", "kunye", 18),
    ("Başlık", "Article / Title", "Makalenin başlığı", "kunye", 34),
    ("Yayın yeri", "Journal / Conference", "Dergi ya da konferansın adı", "kunye", 22),
    ("DOI", "DOI / Link", "Makaleye tek tıkla dönebilmen için", "kunye", 22),
    ("Durum", "Status", "Okunacak, okunuyor, okundu (listeden seç)", "kunye", 12),
    ("Problem", "Problem / Motivation", "Makalenin çözmeye çalıştığı sorun ve neden önemli olduğu. Tek cümle", "icerik", 32),
    ("Yöntem", "Method / Approach", "Sorunu nasıl ele almışlar? Deney, simülasyon, anket, yeni bir model...", "icerik", 26),
    ("Model / algoritma", "Model / Algorithm / Architecture", "Kullanılan ya da önerilen model, algoritma, mimari", "icerik", 22),
    ("Veri seti", "Dataset", "Hangi veriyle çalışmışlar? Adı ve büyüklüğü", "icerik", 22),
    ("Değerlendirme ölçütleri", "Evaluation Metrics", "Başarıyı neyle ölçmüşler? (doğruluk, F1, hata oranı, süre...)", "icerik", 20),
    ("Sonuç", "Results", "Ne bulmuşlar? Mümkünse sayıyla", "icerik", 24),
    ("Katkı", "Contribution", "Yazarların yeni dediği şey. Genellikle girişin sonunda madde madde yazılır", "icerik", 28),
    ("Sınırlılıklar", "Limitations", "Yazarların kendi kabul ettiği zayıflıklar", "icerik", 26),
    ("Eksik / fırsat", "Literature Gap / Future Work", "Makalenin cevapsız bıraktığı soru; senin fark ettiğin ya da yazarların ileride çalışılabilir dediği şey", "icerik", 30),
    ("Konuna özgü 1", "Topic-specific", "Makalelerin birbirinden ayrıldığı bir boyut. Başlığı kendi konuna göre değiştir (örnekte: Etiketli veri)", "ozgu", 18),
    ("Konuna özgü 2", "Topic-specific", "İkinci bir boyut. Başlığı kendi konuna göre değiştir (örnekte: Görüntü türü)", "ozgu", 18),
    ("Not", "Notes", "Aklına gelen fikir, başka bir makaleyle bağlantı, sayfa numarası", "not", 30),
]

DURUMLAR = ["Okunacak", "Okunuyor", "Okundu"]
OZGU1 = ["Az", "Orta", "Çok"]
OZGU2 = ["Röntgen", "BT", "MR", "Ultrason"]

# Kurgusal örnek satırlar (sitedeki örnekle aynı çalışmalar).
ORNEKLER = [
    ["Çalışma A (2022)", "Örnek: kurgusal bir çalışma", "Örnek dergi", "", "Okundu",
     "Akciğer röntgenlerinde hastalık tespiti", "Sıfırdan eğitilen evrişimli sinir ağı", "CNN",
     "Herkese açık veri seti", "Doğruluk, F1", "Yüksek doğruluk", "Büyük veriyle güçlü bir temel model",
     "Çok etiketli veri gerektiriyor", "Az veriyle denenmemiş", "Çok", "Röntgen", "Örnek satır: silip kendi makalelerini yaz"],
    ["Çalışma B (2023)", "Örnek: kurgusal bir çalışma", "Örnek konferans", "", "Okundu",
     "Etiketli veri azken başarı düşüyor", "Transfer öğrenme", "Önceden eğitilmiş CNN",
     "Herkese açık veri seti", "Doğruluk, F1", "A'ya yakın doğruluk", "Az veriyle benzer başarı",
     "Tek bir veri setinde test edilmiş", "Tek hastane verisi yok", "Az", "Röntgen", ""],
    ["Çalışma C (2024)", "Örnek: kurgusal bir çalışma", "Örnek dergi", "", "Okunuyor",
     "Farklı hastanelerin verisinde genelleme", "Transfer öğrenme ve veri artırma", "Önceden eğitilmiş CNN",
     "Tek hastanenin verisi", "Doğruluk, AUC", "B'den biraz iyi", "Veri artırmanın etkisini gösteriyor",
     "Tek hastane, tek cihaz", "Farklı cihazlarla test edilmemiş", "Az", "Röntgen", ""],
]

ince = Side(style="thin", color="CBD5E1")
KENAR = Border(left=ince, right=ince, top=ince, bottom=ince)
SARILI = Alignment(wrap_text=True, vertical="top")


def matris(ws):
    ws.title = "Matris"
    # 1. satır: grup başlıkları
    i = 1
    while i <= len(SUTUNLAR):
        grup = SUTUNLAR[i - 1][3]
        j = i
        while j < len(SUTUNLAR) and SUTUNLAR[j][3] == grup:
            j += 1
        ad, dolgu, yazi = GRUPLAR[grup]
        ws.cell(row=1, column=i, value=ad)
        if j > i:
            ws.merge_cells(start_row=1, start_column=i, end_row=1, end_column=j)
        for c in range(i, j + 1):
            h = ws.cell(row=1, column=c)
            h.fill = PatternFill("solid", fgColor=dolgu)
            h.font = Font(name=FONT, bold=True, color=yazi, size=10)
            h.alignment = Alignment(horizontal="left", vertical="center")
        i = j + 1

    # 2. satır: sütun adları, 3. satır: İngilizce karşılıkları
    for c, (ad, en, _, grup, genislik) in enumerate(SUTUNLAR, start=1):
        _, dolgu, yazi = GRUPLAR[grup]
        h = ws.cell(row=2, column=c, value=ad)
        h.font = Font(name=FONT, bold=True, size=11)
        h.fill = PatternFill("solid", fgColor=dolgu)
        h.alignment = Alignment(wrap_text=True, vertical="center")
        h.border = KENAR
        e = ws.cell(row=3, column=c, value=en)
        e.font = Font(name=FONT, italic=True, color="64748B", size=9)
        e.fill = PatternFill("solid", fgColor=dolgu)
        e.border = KENAR
        ws.column_dimensions[get_column_letter(c)].width = genislik
    ws.row_dimensions[2].height = 30

    # Örnek satırlar
    for r, satir in enumerate(ORNEKLER, start=4):
        for c, deger in enumerate(satir, start=1):
            h = ws.cell(row=r, column=c, value=deger or None)
            h.font = Font(name=FONT, size=10, color="334155")
            h.alignment = SARILI
            h.border = KENAR

    # Boş satırlara da kenar ve hizalama
    son = 3 + SATIR_SAYISI
    for r in range(4 + len(ORNEKLER), son + 1):
        for c in range(1, len(SUTUNLAR) + 1):
            h = ws.cell(row=r, column=c)
            h.font = Font(name=FONT, size=10)
            h.alignment = SARILI
            h.border = KENAR

    # Açılır listeler (Listeler sayfasından)
    kolon = {ad: get_column_letter(i) for i, (ad, *_rest) in enumerate(SUTUNLAR, start=1)}
    for ad, aralik, mesaj in [
        ("Durum", "=Listeler!$A$2:$A$4", "Okunacak, okunuyor ya da okundu"),
        ("Konuna özgü 1", "=Listeler!$B$2:$B$20", "Seçenekleri Listeler sayfasından değiştirebilirsin"),
        ("Konuna özgü 2", "=Listeler!$C$2:$C$20", "Seçenekleri Listeler sayfasından değiştirebilirsin"),
    ]:
        dv = DataValidation(type="list", formula1=aralik, allow_blank=True)
        dv.promptTitle = ad
        dv.prompt = mesaj
        dv.showInputMessage = True
        dv.showErrorMessage = False  # listede olmayan değer yazılırsa engelleme
        dv.add(f"{kolon[ad]}4:{kolon[ad]}{son}")
        ws.add_data_validation(dv)

    ws.freeze_panes = "B4"
    ws.auto_filter.ref = f"A3:{get_column_letter(len(SUTUNLAR))}{son}"
    ws.sheet_view.zoomScale = 90


def listeler(wb):
    ws = wb.create_sheet("Listeler")
    for c, (baslik, degerler) in enumerate(
        [("Durum", DURUMLAR), ("Konuna özgü 1", OZGU1), ("Konuna özgü 2", OZGU2)], start=1
    ):
        h = ws.cell(row=1, column=c, value=baslik)
        h.font = Font(name=FONT, bold=True)
        h.fill = PatternFill("solid", fgColor="E2E8F0")
        for r, d in enumerate(degerler, start=2):
            ws.cell(row=r, column=c, value=d).font = Font(name=FONT, size=10)
        ws.column_dimensions[get_column_letter(c)].width = 20
    ws.cell(row=1, column=5, value="Açılır listelerin seçenekleri burada. B ve C sütunlarını kendi konuna göre değiştir; en fazla 19 seçenek.").font = Font(name=FONT, italic=True, color="64748B", size=10)


def nasil(wb):
    """Yönerge ve sütun tanımları tek sayfada (Matris'ten sonra)."""
    ws = wb.create_sheet("Nasıl kullanılır", 1)
    for c, w in zip("ABCD", [24, 30, 16, 80]):
        ws.column_dimensions[c].width = w

    def metin(r, deger, font):
        ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=4)
        h = ws.cell(row=r, column=1, value=deger)
        h.font = font
        h.alignment = Alignment(wrap_text=True, vertical="top")

    satirlar = [
        ("Literatür matrisi şablonu", Font(name=FONT, bold=True, size=16)),
        ("Akademik Rehber: ensarakbas77.github.io/akademik-rehber", Font(name=FONT, color="64748B", size=10)),
        (None, None),
        ("Her satır bir makale, her sütun aynı soru. Tablo dolunca bir sütuna göre süzüp makaleleri karşılaştırırsın.", Font(name=FONT, size=11)),
        (None, None),
        ("Nasıl kullanılır?", Font(name=FONT, bold=True, size=12)),
        ("1. Matris sayfasındaki üç örnek satırı (Çalışma A, B, C) sil; bunlar yalnızca biçimi göstermek için kurgusal.", Font(name=FONT, size=11)),
        ("2. 'Konuna özgü 1' ve 'Konuna özgü 2' başlıklarını kendi konunun karşılaştırma boyutlarıyla değiştir (ör. saldırı türü, örneklem, dil).", Font(name=FONT, size=11)),
        ("3. Bu iki sütunun açılır liste seçeneklerini Listeler sayfasından değiştir.", Font(name=FONT, size=11)),
        ("4. Her makaleyi okurken bir satır doldur. Hücrelere birkaç kelime ya da tek cümle yaz; makaleden cümle yapıştırma.", Font(name=FONT, size=11)),
        ("5. Bir sütunun ne anlama geldiğinden emin değilsen aşağıdaki tabloya bak.", Font(name=FONT, size=11)),
        ("6. Başlık satırındaki filtre oklarıyla süz, sırala; boş kalan hücrelere ve tekrar eden sınırlılıklara bak.", Font(name=FONT, size=11)),
        (None, None),
        ("Renkler: gri künye ve takip · mavi içerik · yeşil konuna özgü sütunlar", Font(name=FONT, size=11)),
        ("Ayrıntılı anlatım: Kaynaklarını ve notlarını düzenli tut > Literatür matrisi", Font(name=FONT, size=11)),
        (None, None),
        ("Sütun tanımları", Font(name=FONT, bold=True, size=12)),
    ]
    r = 1
    for deger, font in satirlar:
        if deger:
            metin(r, deger, font)
        r += 1

    for c, b in enumerate(["Sütun", "İngilizce karşılığı", "Grup", "Ne yazılır?"], start=1):
        h = ws.cell(row=r, column=c, value=b)
        h.font = Font(name=FONT, bold=True)
        h.fill = PatternFill("solid", fgColor="E2E8F0")
        h.border = KENAR
    for ad, en, aciklama, grup, _ in SUTUNLAR:
        r += 1
        _, dolgu, _ = GRUPLAR[grup]
        for c, deger in enumerate([ad, en, GRUPLAR[grup][0] or "Not", aciklama], start=1):
            h = ws.cell(row=r, column=c, value=deger)
            h.font = Font(name=FONT, size=10, bold=(c == 1))
            h.alignment = SARILI
            h.border = KENAR
            if c == 1:
                h.fill = PatternFill("solid", fgColor=dolgu)

    r += 2
    metin(r, "Sık karıştırılan üç sütun", Font(name=FONT, bold=True, size=12))
    for n in [
        "Problem: makalenin çözdüğü sorun.",
        "Sınırlılıklar: yazarların kendi çalışmaları için kabul ettiği zayıflık.",
        "Eksik / fırsat: makalenin çözmeden bıraktığı soru. Tez fikirleri çoğu zaman buradan çıkar.",
    ]:
        r += 1
        metin(r, n, Font(name=FONT, size=11))


def main():
    wb = Workbook()
    matris(wb.active)
    listeler(wb)
    nasil(wb)
    wb.active = 0
    CIKTI.parent.mkdir(parents=True, exist_ok=True)
    wb.save(CIKTI)
    print(CIKTI)


if __name__ == "__main__":
    main()
