import type { FeaturedProject, Writing } from "@/lib/portfolio-data";

type ArtworkVariant = FeaturedProject["imageVariant"] | Writing["imageVariant"];

const palettes: Record<ArtworkVariant, { back: string; card: string; accent: string; line: string }> = {
  course: { back: "#14253e", card: "#1c3454", accent: "#5eead4", line: "#89a0bd" },
  music: { back: "#14273a", card: "#1b3946", accent: "#75e6b2", line: "#9bb6bd" },
  editor: { back: "#12283c", card: "#172d44", accent: "#65dfc8", line: "#8298ad" },
  portfolio: { back: "#182740", card: "#203652", accent: "#7ce6d5", line: "#a5b6c8" },
  ideas: { back: "#202944", card: "#33405a", accent: "#e5bf74", line: "#a4afc4" },
  accessibility: { back: "#182b3c", card: "#203b4d", accent: "#77dfcf", line: "#a3b8c2" },
  search: { back: "#202b43", card: "#2b3c56", accent: "#76c7dc", line: "#abb8ca" },
  mobile: { back: "#1d2b42", card: "#293d59", accent: "#8bbce0", line: "#aab9cc" },
};

export default function Artwork({
  variant,
  alt,
  compact = false,
}: {
  variant: ArtworkVariant;
  alt: string;
  compact?: boolean;
}) {
  const colors = palettes[variant];
  return (
    <svg className={compact ? "artwork artwork-compact" : "artwork"} viewBox="0 0 320 190" role="img" aria-label={alt}>
      <rect width="320" height="190" rx="5" fill={colors.back} />
      {variant === "course" && (
        <>
          <rect x="20" y="21" width="181" height="106" rx="4" fill={colors.card} />
          <rect x="31" y="32" width="159" height="84" rx="3" fill="#0c172a" />
          <circle cx="110" cy="74" r="17" fill={colors.accent} opacity=".92" />
          <path d="m106 65 13 9-13 9Z" fill="#13243a" />
          <rect x="215" y="22" width="84" height="7" rx="3.5" fill={colors.line} opacity=".75" />
          <rect x="215" y="42" width="77" height="6" rx="3" fill={colors.accent} opacity=".8" />
          {[0, 1, 2, 3].map((n) => <g key={n}><rect x="215" y={59 + n * 16} width="84" height="11" rx="3" fill={colors.card} /><circle cx="222" cy={64 + n * 16} r="2" fill={colors.accent} /></g>)}
          <rect x="20" y="144" width="279" height="6" rx="3" fill={colors.line} opacity=".4" />
          <rect x="20" y="160" width="175" height="6" rx="3" fill={colors.line} opacity=".25" />
        </>
      )}
      {variant === "music" && (
        <>
          <rect x="18" y="19" width="284" height="152" rx="5" fill={colors.card} />
          <rect x="31" y="32" width="76" height="76" rx="5" fill={colors.accent} opacity=".75" />
          <path d="M78 48v39a11 11 0 1 1-5-9V58l-25 6v28a11 11 0 1 1-5-9V57l35-9Z" fill="#14253d" />
          <rect x="122" y="34" width="105" height="7" rx="3.5" fill={colors.line} opacity=".8" />
          <rect x="122" y="50" width="70" height="5" rx="2.5" fill={colors.line} opacity=".45" />
          <rect x="122" y="69" width="160" height="5" rx="2.5" fill={colors.accent} opacity=".8" />
          <rect x="122" y="83" width="130" height="4" rx="2" fill={colors.line} opacity=".35" />
          {[0, 1, 2].map((n) => <g key={n}><rect x="33" y={122 + n * 13} width="15" height="8" rx="2" fill={colors.accent} opacity=".65" /><rect x="57" y={123 + n * 13} width={110 - n * 12} height="5" rx="2.5" fill={colors.line} opacity=".45" /></g>)}
          <circle cx="274" cy="147" r="13" fill={colors.accent} /><path d="m271 140 10 7-10 7Z" fill="#14253d" />
        </>
      )}
      {variant === "editor" && (
        <>
          <rect x="18" y="18" width="284" height="154" rx="6" fill={colors.card} />
          <path d="M18 37h284" stroke={colors.line} opacity=".22" />
          {[0, 1, 2].map((n) => <circle key={n} cx={29 + n * 10} cy="28" r="2.5" fill={colors.accent} opacity={.8 - n * .15} />)}
          <rect x="29" y="48" width="48" height="115" rx="2" fill="#122238" />
          {[0, 1, 2, 3, 4, 5].map((n) => <rect key={n} x="37" y={58 + n * 15} width={n % 2 ? 26 : 33} height="4" rx="2" fill={colors.line} opacity=".3" />)}
          {[0, 1, 2, 3, 4, 5, 6].map((n) => <g key={n}><rect x="89" y={51 + n * 15} width={n % 2 ? 92 : 35 + (n % 3) * 21} height="4" rx="2" fill={n % 3 === 0 ? colors.accent : colors.line} opacity={n % 3 === 0 ? ".8" : ".48"} /><rect x={100 + (n % 2) * 28} y={57 + n * 15} width="53" height="3" rx="1.5" fill={colors.line} opacity=".24" /></g>)}
          <rect x="201" y="49" width="88" height="110" rx="4" fill="#132238" />
          <rect x="210" y="60" width="70" height="5" rx="2" fill={colors.accent} opacity=".7" />
          <rect x="210" y="73" width="59" height="4" rx="2" fill={colors.line} opacity=".35" />
          <rect x="210" y="88" width="70" height="55" rx="3" fill={colors.card} />
        </>
      )}
      {variant === "portfolio" && (
        <>
          <rect x="18" y="18" width="284" height="154" rx="5" fill="#101b2f" />
          <rect x="18" y="18" width="111" height="154" rx="5" fill="#15243c" />
          <rect x="31" y="37" width="70" height="11" rx="4" fill={colors.line} opacity=".9" />
          <rect x="31" y="56" width="61" height="5" rx="2.5" fill={colors.line} opacity=".5" />
          {[0, 1, 2].map((n) => <g key={n}><rect x="31" y={85 + n * 14} width={18 + n * 5} height="2" fill={colors.line} opacity=".5" /><rect x="58" y={83 + n * 14} width="41" height="5" rx="2" fill={colors.line} opacity=".3" /></g>)}
          <rect x="148" y="35" width="128" height="7" rx="3.5" fill={colors.line} opacity=".45" />
          {[0, 1, 2].map((n) => <g key={n}><rect x="148" y={54 + n * 32} width="139" height="24" rx="3" fill={colors.card} /><rect x="157" y={61 + n * 32} width="71" height="4" rx="2" fill={colors.accent} opacity=".72" /><rect x="157" y={69 + n * 32} width="113" height="3" rx="1.5" fill={colors.line} opacity=".3" /></g>)}
        </>
      )}
      {variant === "ideas" && (
        <>
          <circle cx="160" cy="95" r="63" fill={colors.card} />
          <circle cx="160" cy="95" r="42" fill={colors.accent} opacity=".78" />
          <path d="M137 103c7-21 17-28 25-11 8 18 14 16 24-9" fill="none" stroke={colors.back} strokeWidth="7" strokeLinecap="round" />
          <rect x="33" y="33" width="67" height="5" rx="2.5" fill={colors.line} opacity=".45" />
          <rect x="216" y="53" width="68" height="5" rx="2.5" fill={colors.line} opacity=".45" />
          <rect x="48" y="148" width="54" height="5" rx="2.5" fill={colors.line} opacity=".35" />
          <rect x="222" y="143" width="54" height="5" rx="2.5" fill={colors.line} opacity=".35" />
        </>
      )}
      {variant === "accessibility" && (
        <>
          <rect x="18" y="18" width="284" height="154" rx="5" fill={colors.card} />
          <circle cx="160" cy="83" r="42" fill={colors.accent} />
          <circle cx="160" cy="69" r="8" fill={colors.back} />
          <path d="M139 91h42M160 80v38m-19 20 19-20 19 20" stroke={colors.back} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="67" y="143" width="186" height="6" rx="3" fill={colors.line} opacity=".45" />
        </>
      )}
      {variant === "search" && (
        <>
          <rect x="21" y="21" width="278" height="148" rx="5" fill={colors.card} />
          <rect x="38" y="38" width="244" height="27" rx="13.5" fill={colors.back} />
          <circle cx="53" cy="51" r="6" fill="none" stroke={colors.accent} strokeWidth="2" />
          <path d="m57.5 55.5 4 4" stroke={colors.accent} strokeWidth="2" strokeLinecap="round" />
          <rect x="70" y="49" width="112" height="4" rx="2" fill={colors.line} opacity=".4" />
          {[0, 1, 2].map((n) => <g key={n}><rect x="38" y={80 + n * 24} width="242" height="17" rx="3" fill={colors.back} /><rect x="48" y={86 + n * 24} width={70 + n * 12} height="4" rx="2" fill={colors.accent} opacity=".7" /><rect x="48" y={92 + n * 24} width="186" height="2" rx="1" fill={colors.line} opacity=".28" /></g>)}
        </>
      )}
      {variant === "mobile" && (
        <>
          <rect x="118" y="12" width="84" height="166" rx="13" fill="#0c182b" stroke={colors.line} strokeOpacity=".35" />
          <rect x="125" y="27" width="70" height="136" rx="7" fill={colors.card} />
          <rect x="149" y="19" width="23" height="3" rx="1.5" fill={colors.line} opacity=".5" />
          <rect x="134" y="38" width="52" height="23" rx="3" fill={colors.accent} opacity=".55" />
          {[0, 1, 2, 3].map((n) => <g key={n}><rect x="134" y={69 + n * 20} width="52" height="15" rx="3" fill={colors.back} /><rect x="139" y={74 + n * 20} width={29 + (n % 2) * 9} height="3" rx="1.5" fill={colors.line} opacity=".5" /><rect x="139" y={80 + n * 20} width="40" height="2" rx="1" fill={colors.line} opacity=".25" /></g>)}
        </>
      )}
    </svg>
  );
}
