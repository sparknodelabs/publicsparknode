"use client";

import { useId } from "react";

export type CategoryArtId =
  | "security-holograms"
  | "hologram-stickers"
  | "cosmetic-labels"
  | "private-labeling"
  | "scratch-cards"
  | "adhesive-labels"
  | "holographic-pouches"
  | "custom-holograms";

const BRAND = {
  orange: "#e8481c",
  yellow: "#f2c511",
  green: "#178a3c",
  navy: "#2c3199",
  navyDark: "#1b1f6b",
};

function HoloDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`holo-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={BRAND.orange} />
        <stop offset="33%" stopColor={BRAND.yellow} />
        <stop offset="66%" stopColor={BRAND.green} />
        <stop offset="100%" stopColor={BRAND.navy} />
      </linearGradient>
      <linearGradient id={`holo-soft-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={BRAND.orange} stopOpacity="0.35" />
        <stop offset="33%" stopColor={BRAND.yellow} stopOpacity="0.35" />
        <stop offset="66%" stopColor={BRAND.green} stopOpacity="0.35" />
        <stop offset="100%" stopColor={BRAND.navy} stopOpacity="0.35" />
      </linearGradient>
    </defs>
  );
}

function Base({ children, bg = "#f7f7fb" }: { children: React.ReactNode; bg?: string }) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" role="img" aria-hidden="true">
      <rect width="200" height="160" fill={bg} />
      {children}
    </svg>
  );
}

function SecurityHolograms({ id }: { id: string }) {
  return (
    <Base>
      <HoloDefs id={id} />
      <path
        d="M100 22 L156 42 V80 C156 112 132 132 100 142 C68 132 44 112 44 80 V42 Z"
        fill={`url(#holo-${id})`}
        opacity="0.18"
      />
      <path
        d="M100 34 L144 50 V80 C144 104 126 120 100 128 C74 120 56 104 56 80 V50 Z"
        fill="none"
        stroke={`url(#holo-${id})`}
        strokeWidth="3"
      />
      <path d="M82 80 L94 92 L120 62" fill="none" stroke={BRAND.navyDark} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  );
}

function HologramStickers({ id }: { id: string }) {
  return (
    <Base>
      <HoloDefs id={id} />
      <circle cx="100" cy="80" r="52" fill={`url(#holo-soft-${id})`} />
      <circle cx="100" cy="80" r="52" fill="none" stroke={`url(#holo-${id})`} strokeWidth="3" />
      <circle cx="100" cy="80" r="34" fill="none" stroke={`url(#holo-${id})`} strokeWidth="2" strokeDasharray="4 5" />
      <path
        d="M100 62 L106 76 L121 76 L109 85 L114 100 L100 91 L86 100 L91 85 L79 76 L94 76 Z"
        fill={BRAND.navyDark}
      />
    </Base>
  );
}

function CosmeticLabels({ id }: { id: string }) {
  return (
    <Base>
      <HoloDefs id={id} />
      <rect x="80" y="34" width="40" height="14" rx="4" fill={BRAND.navyDark} />
      <path d="M84 48 h32 l4 74 a10 10 0 0 1 -10 10 h-20 a10 10 0 0 1 -10 -10 Z" fill="#ffffff" stroke={BRAND.navyDark} strokeWidth="3" />
      <rect x="78" y="78" width="44" height="24" fill={`url(#holo-${id})`} opacity="0.85" />
      <line x1="78" y1="78" x2="122" y2="78" stroke="#ffffff" strokeWidth="1" opacity="0.5" />
      <line x1="78" y1="102" x2="122" y2="102" stroke="#ffffff" strokeWidth="1" opacity="0.5" />
    </Base>
  );
}

function PrivateLabeling({ id }: { id: string }) {
  return (
    <Base>
      <HoloDefs id={id} />
      <rect x="46" y="70" width="52" height="46" rx="3" fill="#ffffff" stroke={BRAND.navyDark} strokeWidth="3" />
      <rect x="102" y="56" width="52" height="60" rx="3" fill="#ffffff" stroke={BRAND.navyDark} strokeWidth="3" />
      <rect x="102" y="56" width="52" height="16" fill={`url(#holo-${id})`} />
      <rect x="46" y="70" width="52" height="12" fill={`url(#holo-${id})`} opacity="0.7" />
      <circle cx="128" cy="94" r="10" fill="none" stroke={`url(#holo-${id})`} strokeWidth="2.5" />
      <path d="M124 94 l3 3 l6 -7" fill="none" stroke={BRAND.navyDark} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  );
}

function ScratchCards({ id }: { id: string }) {
  return (
    <Base>
      <HoloDefs id={id} />
      <rect x="42" y="46" width="116" height="68" rx="8" fill="#ffffff" stroke={BRAND.navyDark} strokeWidth="3" />
      <rect x="58" y="60" width="50" height="14" rx="3" fill={BRAND.navyDark} opacity="0.15" />
      <rect x="58" y="82" width="84" height="22" rx="3" fill={`url(#holo-${id})`} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={70 + i * 13} cy={93} r="1.6" fill="#ffffff" opacity="0.7" />
      ))}
      <path d="M100 82 L134 104" stroke="#ffffff" strokeWidth="2" opacity="0.4" />
    </Base>
  );
}

function AdhesiveLabels({ id }: { id: string }) {
  return (
    <Base>
      <HoloDefs id={id} />
      <ellipse cx="100" cy="60" rx="46" ry="16" fill="#ffffff" stroke={BRAND.navyDark} strokeWidth="3" />
      <path d="M54 60 v20 a46 16 0 0 0 92 0 v-20" fill="none" stroke={BRAND.navyDark} strokeWidth="3" />
      <ellipse cx="100" cy="60" rx="30" ry="10" fill={`url(#holo-${id})`} />
      <path d="M126 96 l18 16 h-14 v10 l-10 -12 Z" fill={`url(#holo-${id})`} opacity="0.85" />
    </Base>
  );
}

function HolographicPouches({ id }: { id: string }) {
  return (
    <Base>
      <HoloDefs id={id} />
      <path
        d="M66 40 h68 l6 20 v50 a10 10 0 0 1 -10 10 H70 a10 10 0 0 1 -10 -10 V60 Z"
        fill="#ffffff"
        stroke={BRAND.navyDark}
        strokeWidth="3"
      />
      <rect x="66" y="66" width="68" height="30" fill={`url(#holo-${id})`} opacity="0.9" />
      <path d="M80 40 v-8 a20 8 0 0 1 40 0 v8" fill="none" stroke={BRAND.navyDark} strokeWidth="3" />
      <line x1="70" y1="58" x2="130" y2="58" stroke={BRAND.navyDark} strokeWidth="2" strokeDasharray="3 3" />
    </Base>
  );
}

function CustomHolograms({ id }: { id: string }) {
  return (
    <Base>
      <HoloDefs id={id} />
      <path d="M78 96 L64 130 L84 122 L92 140 L100 108 Z" fill={BRAND.navyDark} opacity="0.85" />
      <path d="M122 96 L136 130 L116 122 L108 140 L100 108 Z" fill={BRAND.navyDark} opacity="0.85" />
      <circle cx="100" cy="80" r="38" fill={`url(#holo-${id})`} />
      <circle cx="100" cy="80" r="38" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
      <circle cx="100" cy="80" r="24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.8" />
      <path d="M90 80 l7 8 l14 -18" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  );
}

const registry: Record<CategoryArtId, (props: { id: string }) => React.JSX.Element> = {
  "security-holograms": SecurityHolograms,
  "hologram-stickers": HologramStickers,
  "cosmetic-labels": CosmeticLabels,
  "private-labeling": PrivateLabeling,
  "scratch-cards": ScratchCards,
  "adhesive-labels": AdhesiveLabels,
  "holographic-pouches": HolographicPouches,
  "custom-holograms": CustomHolograms,
};

export function CategoryArt({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const uid = useId();
  const Art = registry[category as CategoryArtId] ?? SecurityHolograms;
  return (
    <div className={className}>
      <Art id={uid} />
    </div>
  );
}
