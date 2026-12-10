export function EcosystemDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1536 1024"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <marker
          id="eco-arrow"
          markerWidth="14"
          markerHeight="14"
          refX="9"
          refY="6"
          orient="auto"
        >
          <path
            d="M1 1L10 6 1 11"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* title bands */}
        <text
          x="768"
          y="52"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          letterSpacing="6"
          fill="currentColor"
          stroke="none"
        >
          EKOSISTEM RANTAI PASOK
        </text>
        <text
          x="768"
          y="80"
          textAnchor="middle"
          fontSize="13"
          letterSpacing="4"
          fill="currentColor"
          stroke="none"
        >
          MAKANAN &amp; MINUMAN · CIRCULAR ECOSYSTEM
        </text>

        {/* circular flow paths */}
        <path className="eco-flow" pathLength={100} strokeWidth="3" markerEnd="url(#eco-arrow)" d="M350 532 Q328 484 350 438" />
        <path className="eco-flow eco-flow--slow" pathLength={100} strokeWidth="3" markerEnd="url(#eco-arrow)" d="M481 258 Q541 217 627 210" />
        <path className="eco-flow eco-flow--slow" pathLength={100} strokeWidth="3" markerEnd="url(#eco-arrow)" d="M908 212 Q995 219 1054 261" />
        <path className="eco-flow" pathLength={100} strokeWidth="3" markerEnd="url(#eco-arrow)" d="M1187 443 Q1210 487 1188 532" />
        <path className="eco-flow" pathLength={100} strokeWidth="3" markerEnd="url(#eco-arrow)" d="M1091 742 Q1105 780 1053 780" />
        <path className="eco-flow eco-flow--slow" pathLength={100} strokeWidth="3" markerEnd="url(#eco-arrow)" d="M839 866 Q807 888 771 866" />
        <path className="eco-flow eco-flow--slow" pathLength={100} strokeWidth="3" markerEnd="url(#eco-arrow)" d="M548 785 Q487 772 458 728" />

        {/* radial links to logistics hub */}
        <path className="eco-flow" pathLength={100} strokeWidth="2.5" markerEnd="url(#eco-arrow)" d="M768 309 L768 319" />
        <path className="eco-flow" pathLength={100} strokeWidth="2.5" markerEnd="url(#eco-arrow)" d="M470 359 L601 423" />
        <path className="eco-flow" pathLength={100} strokeWidth="2.5" markerEnd="url(#eco-arrow)" d="M1064 363 L936 425" />
        <path className="eco-flow" pathLength={100} strokeWidth="2.5" markerEnd="url(#eco-arrow)" d="M1074 617 L943 569" />

        {/* central logistics hub */}
        <circle cx="768" cy="505" r="174" strokeWidth="6" />
        <circle cx="768" cy="505" r="158" strokeWidth="1" />
        <text
          x="768"
          y="497"
          textAnchor="middle"
          fontSize="26"
          fontWeight="800"
          letterSpacing="3"
          fill="currentColor"
          stroke="none"
        >
          DISTRIBUSI &amp;
        </text>
        <text
          x="768"
          y="530"
          textAnchor="middle"
          fontSize="26"
          fontWeight="800"
          letterSpacing="3"
          fill="currentColor"
          stroke="none"
        >
          LOGISTIK
        </text>
        <text
          x="768"
          y="558"
          textAnchor="middle"
          fontSize="12"
          letterSpacing="2"
          fill="currentColor"
          stroke="none"
        >
          PUSAT ALIRAN BARANG
        </text>

        {/* consumer */}
        <circle cx="768" cy="165" r="132" strokeWidth="4" />
        <text
          x="768"
          y="160"
          textAnchor="middle"
          fontSize="22"
          fontWeight="800"
          fill="currentColor"
          stroke="none"
        >
          KONSUMEN AKHIR
        </text>
        <text
          x="768"
          y="186"
          textAnchor="middle"
          fontSize="14"
          fill="currentColor"
          stroke="none"
        >
          Pelanggan / User
        </text>

        {/* platform digital */}
        <circle cx="350" cy="300" r="122" strokeWidth="4" />
        <text
          x="350"
          y="294"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="currentColor"
          stroke="none"
        >
          Platform Digital
        </text>
        <text
          x="350"
          y="320"
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill="currentColor"
          stroke="none"
        >
          &amp; Delivery App
        </text>

        {/* restaurant retail */}
        <circle cx="1185" cy="305" r="122" strokeWidth="4" />
        <text
          x="1185"
          y="299"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="currentColor"
          stroke="none"
        >
          Restoran &amp; Retail
        </text>
        <text
          x="1185"
          y="325"
          textAnchor="middle"
          fontSize="14"
          fill="currentColor"
          stroke="none"
        >
          Kafe, QSR, dll
        </text>

        {/* marketing */}
        <circle cx="1190" cy="660" r="112" strokeWidth="4" />
        <text
          x="1190"
          y="654"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="currentColor"
          stroke="none"
        >
          Pemasaran &amp;
        </text>
        <text
          x="1190"
          y="680"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="currentColor"
          stroke="none"
        >
          Branding
        </text>

        {/* support */}
        <circle cx="960" cy="850" r="105" strokeWidth="4" />
        <text
          x="960"
          y="838"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="currentColor"
          stroke="none"
        >
          Pendukung
        </text>
        <text
          x="960"
          y="862"
          textAnchor="middle"
          fontSize="12"
          fill="currentColor"
          stroke="none"
        >
          Keuangan · Teknologi
        </text>
        <text
          x="960"
          y="880"
          textAnchor="middle"
          fontSize="12"
          fill="currentColor"
          stroke="none"
        >
          Regulasi
        </text>

        {/* supplier */}
        <circle cx="650" cy="850" r="105" strokeWidth="4" />
        <text
          x="650"
          y="844"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          fill="currentColor"
          stroke="none"
        >
          Pemasok &amp; Petani
        </text>
        <text
          x="650"
          y="870"
          textAnchor="middle"
          fontSize="12"
          fill="currentColor"
          stroke="none"
        >
          Bahan Baku
        </text>

        {/* producer */}
        <circle cx="350" cy="660" r="112" strokeWidth="4" />
        <text
          x="350"
          y="648"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="currentColor"
          stroke="none"
        >
          Produsen /
        </text>
        <text
          x="350"
          y="674"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="currentColor"
          stroke="none"
        >
          Pengolahan
        </text>
        <text
          x="350"
          y="700"
          textAnchor="middle"
          fontSize="12"
          fill="currentColor"
          stroke="none"
        >
          Makanan &amp; Minuman
        </text>
      </g>
    </svg>
  );
}
