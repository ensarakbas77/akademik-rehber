// Akademik Rehber logosu: mavi zemin üzerinde açık bir kitap ve ayraç.
// Renkler bölüm değişkenlerinden geldiği için açık ve koyu temaya uyar.
// src/app/icon.svg aynı çizimin sabit renkli hâli.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="8" fill="var(--sec-baslangic)" />
      <path
        d="M6.5 10.2c3-1.2 6-1 9 .9v12.4c-3-1.9-6-2.1-9-.9z"
        fill="var(--bg)"
      />
      <path
        d="M25.5 10.2c-3-1.2-6-1-9 .9v12.4c3-1.9 6-2.1 9-.9z"
        fill="var(--bg)"
        opacity=".82"
      />
      <path d="M19.6 9.4h3v6.2l-1.5-1.2-1.5 1.2z" fill="var(--sec-akyazim)" />
    </svg>
  );
}
