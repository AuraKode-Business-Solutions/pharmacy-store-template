import React from 'react';
import { PharmacyProduct } from '@/data/pharmacyCatalog';

/**
 * Aesop-inspired minimalist apothecary packaging illustration in pure SVG/CSS.
 * Zero external image dependencies so every card renders sharply out of the box.
 */
export function PackagingVisual({
  product,
  size = 'card',
}: {
  product: PharmacyProduct;
  size?: 'card' | 'hero' | 'gallery';
}) {
  const heightClass =
    size === 'gallery'
      ? 'h-64 w-64'
      : size === 'hero'
      ? 'h-44 w-44'
      : 'h-36 w-36';

  const isAmber =
    product.vesselStyle === 'amber-jar' ||
    product.vesselStyle === 'amber-dropper';
  const glassFill = isAmber ? '#78350F' : '#DCE4E2';
  const glassHighlight = isAmber ? '#B45309' : '#FFFFFF';
  const labelBg = '#FAF9F5';

  return (
    <div className="relative flex items-center justify-center">
      <svg
        viewBox="0 0 180 180"
        className={`${heightClass} transition-transform duration-500`}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`body-${product.id}-${size}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={glassFill} stopOpacity={isAmber ? 0.92 : 0.72} />
            <stop offset="35%" stopColor={glassHighlight} stopOpacity={isAmber ? 0.55 : 0.92} />
            <stop offset="100%" stopColor={glassFill} stopOpacity={isAmber ? 0.95 : 0.85} />
          </linearGradient>
        </defs>

        {/* Soft Studio Floor Shadow */}
        <ellipse cx="90" cy="158" rx="44" ry="6" fill="#0E171A" fillOpacity="0.08" />

        {product.vesselStyle === 'clinical-tube' ? (
          <>
            {/* Minimalist Brushed Aluminum Tube */}
            <path
              d="M58 34 H122 L114 134 H66 Z"
              fill="#E5E9E8"
              stroke="#CBD5D3"
              strokeWidth="1"
            />
            <rect x="56" y="28" width="68" height="8" rx="1.5" fill="#0E171A" />
            <rect x="81" y="134" width="18" height="14" rx="2" fill="#0E171A" />
            {/* Aesop-style Cream Clinical Label */}
            <rect
              x="64"
              y="52"
              width="52"
              height="66"
              rx="1.5"
              fill={labelBg}
              stroke="#E4E8E7"
              strokeWidth="0.8"
            />
          </>
        ) : product.vesselStyle === 'blister-pack' ? (
          <>
            {/* Minimalist Clinical Carton + Aluminum Blister Strip */}
            <rect
              x="44"
              y="32"
              width="92"
              height="118"
              rx="6"
              fill="#FFFFFF"
              stroke="#D5DCDA"
              strokeWidth="1.2"
            />
            <rect x="44" y="32" width="92" height="10" rx="2" fill="#0E171A" />
            {/* Foil Blister Dots */}
            {[0, 1, 2].map((row) =>
              [0, 1].map((col) => (
                <ellipse
                  key={`${row}-${col}`}
                  cx={72 + col * 36}
                  cy={110 + row * 14}
                  rx="9"
                  ry="4.5"
                  fill="#F1F4F3"
                  stroke="#CBD5D3"
                  strokeWidth="0.9"
                />
              ))
            )}
            <rect
              x="54"
              y="50"
              width="72"
              height="46"
              rx="2"
              fill={labelBg}
              stroke="#E4E8E7"
              strokeWidth="0.8"
            />
          </>
        ) : (
          <>
            {/* Amber / Frosted Apothecary Bottle */}
            <rect
              x="52"
              y="52"
              width="76"
              height="100"
              rx="10"
              fill={`url(#body-${product.id}-${size})`}
              stroke={isAmber ? '#451A03' : '#CBD5D3'}
              strokeWidth="1"
            />
            {/* Neck */}
            <rect
              x="72"
              y="38"
              width="36"
              height="16"
              rx="3"
              fill={`url(#body-${product.id}-${size})`}
            />
            {/* Cap or Dropper Pipette */}
            {product.vesselStyle === 'amber-dropper' ? (
              <>
                <rect x="70" y="28" width="40" height="12" rx="2" fill="#0E171A" />
                <path
                  d="M82 28 V16 C82 11 98 11 98 16 V28 Z"
                  fill="#1E293B"
                />
              </>
            ) : (
              <rect x="66" y="22" width="48" height="18" rx="3" fill="#0E171A" />
            )}

            {/* Aesop-Inspired Typographic Label */}
            <rect
              x="54"
              y="68"
              width="72"
              height="68"
              rx="1.5"
              fill={labelBg}
              stroke="#E4E8E7"
              strokeWidth="0.8"
            />
          </>
        )}

        {/* Shared Minimalist Swiss Label Typography */}
        <line
          x1="62"
          y1={product.vesselStyle === 'blister-pack' ? 58 : 78}
          x2="118"
          y2={product.vesselStyle === 'blister-pack' ? 58 : 78}
          stroke="#0E171A"
          strokeWidth="1.2"
        />
        <text
          x="62"
          y={product.vesselStyle === 'blister-pack' ? 70 : 90}
          fill="#0E171A"
          fontSize="7"
          fontFamily="serif"
          fontWeight="600"
        >
          {product.name.slice(0, 15)}
        </text>
        <text
          x="62"
          y={product.vesselStyle === 'blister-pack' ? 80 : 101}
          fill="#5A686E"
          fontSize="5"
          fontFamily="monospace"
        >
          {product.defaultDosage} • {product.labPurity}
        </text>
        <rect
          x="62"
          y={product.vesselStyle === 'blister-pack' ? 86 : 114}
          width="24"
          height="3"
          rx="1"
          fill="#0B6E63"
        />
      </svg>
    </div>
  );
}
