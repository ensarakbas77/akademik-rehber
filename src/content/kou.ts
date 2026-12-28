// KOÜ FBE bölümünün dayandığı belgeler. Her KOÜ sayfasının sonunda gösterilir.
// Tarihler belgelerin kendisinden alındı (docs/kou-notlar/).

export const fbeSite = "https://fbe.kocaeli.edu.tr";

export type KouBelge = {
  ad: string;
  kisa: string;
  tarih: string;
  /** Resmî sitedeki adres (varsa) */
  url?: string;
};

export const kouBelgeler: KouBelge[] = [
  {
    ad: "KOÜ Lisansüstü Eğitim ve Öğretim Yönetmeliği",
    kisa: "Yönetmelik",
    tarih:
      "Resmî Gazete, 18 Eylül 2023, sayı 32313. 2023-2024 eğitim-öğretim yılı başında yürürlüğe girdi.",
  },
  {
    ad: "KOÜ Fen Bilimleri Enstitüsü Uygulama Esasları",
    kisa: "Uygulama Esasları",
    tarih:
      "2024-2025 güz döneminde yürürlüğe girdi, bütün lisansüstü öğrencilere uygulanır. Sitedeki anlatım, enstitünün 12 Ocak 2026 tarihli dosyasına dayanıyor.",
    url: "https://api.kocaeli.edu.tr/api/FileOperation/OpenFile?filePath=1022%2FDocument%2FFiles%2F2026%2F01%2F20260112_daf6d_yeni-uygulama-esaslari-2026-3f0.pdf",
  },
  {
    ad: "KOÜ Fen Bilimleri Enstitüsü Tez Yazım Kılavuzu",
    kisa: "Tez Yazım Kılavuzu",
    tarih:
      "Kapakta 2020 yazıyor. Enstitünün sitesindeki güncel dosya 28 Nisan 2026 tarihli ve yapay zekâ beyanını içeriyor.",
    url: "https://api.kocaeli.edu.tr/api/FileOperation/OpenFile?filePath=1022%2FDocument%2FFiles%2F2026%2F04%2F20260428_dcb07_2026tykrevize1-38d.pdf",
  },
  {
    ad: "Enstitünün Tez Teslim ve Kontrol Süreçleri sayfası",
    kisa: "Enstitü süreç sayfası",
    tarih:
      "Sayfanın üzerinde tarih yok. Bu site için 28 Aralık 2026'da okundu, değişmiş olabilir.",
    url: "https://fbe.kocaeli.edu.tr/sayfalar/tez-teslim-ve-kontrol-surecleri-222",
  },
];
