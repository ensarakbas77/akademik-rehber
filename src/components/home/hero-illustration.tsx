// Ana sayfa girişindeki çizim: kitap yığını, açık kitap, kep, büyüteç ve
// küçük etiketler. Renkler tema ve bölüm değişkenlerinden (--sec-*) gelir,
// bu yüzden açık ve koyu temada aynı çizim çalışır. Süs amaçlı: aria-hidden.

const satir = (x: number, y: number, w: number, vurgu?: string) => (
  <rect
    key={`${x}-${y}`}
    x={x}
    y={y}
    width={w}
    height={6}
    rx={3}
    fill={vurgu ?? "var(--border)"}
    opacity={vurgu ? 0.55 : 1}
  />
);

export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 460"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      {/* Zemin: yumuşak daire ve noktalı halka */}
      <circle
        cx="300"
        cy="240"
        r="190"
        fill="var(--sec-baslangic)"
        opacity=".08"
      />
      <circle
        cx="300"
        cy="240"
        r="216"
        stroke="var(--border)"
        strokeWidth="2"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />

      {/* Kitap yığını */}
      <g>
        <rect
          x="58"
          y="372"
          width="250"
          height="40"
          rx="7"
          fill="var(--sec-yonetim)"
        />
        <rect
          x="66"
          y="380"
          width="228"
          height="24"
          rx="4"
          fill="var(--bg)"
          opacity=".9"
        />
        <rect
          x="58"
          y="372"
          width="22"
          height="40"
          rx="7"
          fill="var(--sec-yonetim)"
        />
        <rect
          x="88"
          y="390"
          width="150"
          height="4"
          rx="2"
          fill="var(--border)"
        />

        <rect
          x="84"
          y="334"
          width="214"
          height="38"
          rx="7"
          fill="var(--sec-kimlik)"
        />
        <rect
          x="92"
          y="342"
          width="196"
          height="22"
          rx="4"
          fill="var(--bg)"
          opacity=".9"
        />
        <rect
          x="276"
          y="334"
          width="22"
          height="38"
          rx="7"
          fill="var(--sec-kimlik)"
        />
        <rect
          x="110"
          y="351"
          width="120"
          height="4"
          rx="2"
          fill="var(--border)"
        />

        <rect
          x="68"
          y="298"
          width="220"
          height="36"
          rx="7"
          fill="var(--sec-gerekenler)"
        />
        <rect
          x="76"
          y="305"
          width="202"
          height="22"
          rx="4"
          fill="var(--bg)"
          opacity=".9"
        />
        <rect
          x="68"
          y="298"
          width="22"
          height="36"
          rx="7"
          fill="var(--sec-gerekenler)"
        />
        <rect
          x="100"
          y="314"
          width="140"
          height="4"
          rx="2"
          fill="var(--border)"
        />
      </g>

      {/* Kep */}
      <g>
        <path
          d="M120 236v26c0 10 26 18 58 18s58-8 58-18v-26"
          fill="var(--fg)"
          opacity=".88"
        />
        <path d="M178 196 268 230 178 264 88 230z" fill="var(--fg)" />
        <path
          d="M178 230 252 246v34"
          stroke="var(--sec-yonetim)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="252" cy="286" r="7" fill="var(--sec-yonetim)" />
        <circle cx="178" cy="230" r="5" fill="var(--sec-yonetim)" />
      </g>

      {/* Açık kitap */}
      <g>
        <path
          d="M262 140c40-14 82-12 122 8 40-20 82-22 122-8v168c-40-14-82-12-122 8-40-20-82-22-122-8z"
          fill="var(--sec-yazim)"
        />
        <path
          d="M270 130c36-12 74-9 110 10v166c-36-19-74-22-110-10z"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="2"
        />
        <path
          d="M498 130c-36-12-74-9-110 10v166c36-19 74-22 110-10z"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="2"
        />
        {satir(288, 162, 72)}
        {satir(288, 180, 80)}
        {satir(288, 198, 64, "var(--sec-bulma)")}
        {satir(288, 216, 78)}
        {satir(288, 234, 56)}
        {satir(288, 252, 74)}
        <rect
          x="404"
          y="158"
          width="76"
          height="46"
          rx="6"
          fill="var(--sec-gerekenler)"
          opacity=".18"
        />
        <path
          d="m412 196 16-18 14 12 12-16 18 22"
          stroke="var(--sec-gerekenler)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {satir(404, 218, 76)}
        {satir(404, 236, 60)}
        {satir(404, 254, 70)}
        <path d="M454 124h18v44l-9-7-9 7z" fill="var(--sec-akyazim)" />
      </g>

      {/* Büyüteç */}
      <g>
        <circle cx="452" cy="318" r="40" fill="var(--bg)" opacity=".6" />
        <circle
          cx="452"
          cy="318"
          r="40"
          stroke="var(--sec-bulma)"
          strokeWidth="9"
        />
        <path
          d="m481 348 34 34"
          stroke="var(--sec-bulma)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M434 302a24 24 0 0 1 20-8"
          stroke="var(--sec-bulma)"
          strokeWidth="4"
          strokeLinecap="round"
          opacity=".6"
        />
      </g>

      {/* Etiketler */}
      <g className="font-mono" fontSize="17" fontWeight="600">
        <rect
          x="430"
          y="56"
          width="74"
          height="38"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="2"
        />
        <text x="467" y="81" textAnchor="middle" fill="var(--sec-akyazim)">
          [1]
        </text>

        <rect
          x="22"
          y="196"
          width="60"
          height="38"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="2"
        />
        <text x="52" y="221" textAnchor="middle" fill="var(--sec-kou)">
          Q1
        </text>

        <rect
          x="196"
          y="96"
          width="76"
          height="38"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="2"
        />
        <text x="234" y="121" textAnchor="middle" fill="var(--sec-bulma)">
          AND
        </text>
      </g>

      {/* Küçük süsler */}
      <circle cx="120" cy="120" r="6" fill="var(--sec-not)" />
      <circle cx="372" cy="70" r="5" fill="var(--sec-gerekenler)" />
      <circle cx="530" cy="210" r="6" fill="var(--sec-kimlik)" />
      <circle cx="350" cy="420" r="5" fill="var(--sec-baslangic)" />
      <path
        d="M100 160h14M107 153v14"
        stroke="var(--sec-yz)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M520 400h14M527 393v14"
        stroke="var(--sec-yonetim)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
