'use client';

import React from 'react';
import Link from 'next/link';
import { Bookmark, FileUp, Plus, Snowflake } from 'lucide-react';
import { PharmacyProduct } from '@/data/pharmacyCatalog';
import { usePharmacyStore } from '@/store/usePharmacyStore';
import { PackagingVisual } from './PackagingVisual';

export function ProductCard({ product }: { product: PharmacyProduct }) {
  const { addToBag, openRxModal, savedIds, toggleSaved } = usePharmacyStore();
  const isSaved = savedIds.includes(product.id);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E4E8E7] bg-white p-4 transition-all duration-200 hover:border-[#0B6E63]/45 hover:shadow-[0_12px_32px_-14px_rgba(14,23,26,0.1)]">
      <div>
        {/* Soft-Mist Studio Stage (#F1F4F3) */}
        <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-xl bg-[#F1F4F3] p-4">
          {/* Top-Left Semantic Status Pill (Rx or OTC) */}
          <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5">
            {product.isRx ? (
              <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-medium text-[#B45309]">
                Rx
              </span>
            ) : (
              <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-medium text-[#047857]">
                OTC
              </span>
            )}
            {product.coldChainRequired && (
              <span
                title="Cold-Chain Temperature Controlled"
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-[#0B6E63]"
              >
                <Snowflake className="h-3 w-3" strokeWidth={1.5} />
              </span>
            )}
          </div>

          {/* Top-Right Subtle Save/Bookmark Icon */}
          <button
            type="button"
            onClick={() => toggleSaved(product.id)}
            aria-label={isSaved ? `Unsave ${product.name}` : `Save ${product.name}`}
            className={`absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
              isSaved
                ? 'border-[#0B6E63] bg-[#0B6E63] text-white'
                : 'border-[#E4E8E7] bg-white/85 text-[#5A686E] hover:text-[#0E171A]'
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              strokeWidth={1.5}
              fill={isSaved ? 'currentColor' : 'none'}
            />
          </button>

          <Link
            href={`/product/${product.slug}`}
            className="flex h-full w-full items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]"
          >
            <PackagingVisual product={product} size="card" />
          </Link>

          {/* Smooth Hover Reveal Quick Action on Desktop */}
          <div className="absolute inset-x-3 bottom-3 z-10 hidden translate-y-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 md:block">
            {product.isRx ? (
              <button
                type="button"
                onClick={() => openRxModal(product.id, false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#FEF3C7] bg-[#0E171A] py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#0B6E63]"
              >
                <FileUp className="h-3.5 w-3.5" strokeWidth={1.5} />
                Attach Rx
              </button>
            ) : (
              <button
                type="button"
                onClick={() => addToBag({ product })}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0B6E63] py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#08544B]"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                Add to Bag
              </button>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="mt-4 px-1">
          <p className="font-mono text-[11px] tracking-wide text-[#5A686E] uppercase">
            {product.genericSalt} • {product.defaultDosage}
          </p>

          <Link
            href={`/product/${product.slug}`}
            className="mt-1.5 block font-serif text-xl leading-snug text-[#0E171A] transition-colors group-hover:text-[#0B6E63]"
          >
            {product.name}
          </Link>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5A686E]">
            {product.shortSummary}
          </p>
        </div>
      </div>

      {/* Footer Dosages, Price & Mobile Action */}
      <div className="mt-4 border-t border-[#E4E8E7] px-1 pt-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1">
            {product.dosages.slice(0, 3).map((dose) => (
              <span
                key={dose}
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                  dose === product.defaultDosage
                    ? 'border-[#0E171A] bg-[#0E171A] text-white'
                    : 'border-[#E4E8E7] bg-[#F8F9F8] text-[#5A686E]'
                }`}
              >
                {dose}
              </span>
            ))}
          </div>

          <span className="font-mono text-sm font-semibold text-[#0E171A]">
            ${product.price.toFixed(2)}
          </span>
        </div>

        {/* Always-accessible action button on mobile/tablet */}
        <div className="mt-3 md:hidden">
          {product.isRx ? (
            <button
              type="button"
              onClick={() => openRxModal(product.id, false)}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E4E8E7] bg-[#F8F9F8] py-2 text-xs font-medium text-[#0E171A]"
            >
              <FileUp className="h-3.5 w-3.5 text-[#B45309]" strokeWidth={1.5} />
              Attach Rx
            </button>
          ) : (
            <button
              type="button"
              onClick={() => addToBag({ product })}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0B6E63] py-2 text-xs font-medium text-white"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
              Add to Bag
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
