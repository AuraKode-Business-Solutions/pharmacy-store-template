'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown } from 'lucide-react';
import { PHARMACY_CATALOG } from '@/data/pharmacyCatalog';
import {
  CategoryFilter,
  RxFilterMode,
  SortMode,
  usePharmacyStore,
} from '@/store/usePharmacyStore';
import { ProductCard } from './ProductCard';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Rx Prescription',
  'OTC Essentials',
  'Supplements',
  'Derma Care',
];

const RX_TOGGLES: Array<{ value: RxFilterMode; label: string }> = [
  { value: 'ALL', label: 'All' },
  { value: 'OTC', label: 'OTC' },
  { value: 'RX', label: 'Rx Only' },
];

export function CatalogSection() {
  const {
    activeCategory,
    setActiveCategory,
    rxFilter,
    setRxFilter,
    sortBy,
    setSortBy,
    onlyDiagnostics,
    setOnlyDiagnostics,
  } = usePharmacyStore();

  const filteredAndSorted = useMemo(() => {
    const filtered = PHARMACY_CATALOG.filter((item) => {
      if (onlyDiagnostics && !item.isDiagnostic) return false;
      const catMatch =
        activeCategory === 'All' || item.category === activeCategory;
      const rxMatch =
        rxFilter === 'ALL' ||
        (rxFilter === 'RX' && item.isRx) ||
        (rxFilter === 'OTC' && !item.isRx);
      return catMatch && rxMatch;
    });

    const copy = [...filtered];
    if (sortBy === 'price-asc') {
      copy.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      copy.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'purity') {
      copy.sort((a, b) => b.purityNumeric - a.purityNumeric);
    }
    return copy;
  }, [activeCategory, rxFilter, sortBy, onlyDiagnostics]);

  return (
    <section id="catalog" className="border-t border-[#E4E8E7] bg-[#F8F9F8]">
      {/* Sticky Filter Bar */}
      <div className="sticky top-16 z-30 border-b border-[#E4E8E7] bg-[#F8F9F8]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          {/* Animated Framer Motion Category Pills */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category && !onlyDiagnostics;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#5A686E] hover:text-[#0E171A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[#0E171A]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}

            {onlyDiagnostics && (
              <button
                type="button"
                onClick={() => setOnlyDiagnostics(false)}
                className="shrink-0 rounded-full bg-[#0B6E63] px-3.5 py-1.5 text-xs font-medium text-white"
              >
                Diagnostics Only ×
              </button>
            )}
          </div>

          {/* OTC / Rx Only Toggle + Sort Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <div className="inline-flex rounded-full border border-[#E4E8E7] bg-white p-0.5">
              {RX_TOGGLES.map((mode) => {
                const active = rxFilter === mode.value;
                return (
                  <button
                    key={mode.value}
                    type="button"
                    onClick={() => setRxFilter(mode.value)}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                      active
                        ? 'bg-[#0B6E63] text-white'
                        : 'text-[#5A686E] hover:text-[#0E171A]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E8E7] bg-white px-3 py-1.5">
              <ArrowUpDown
                className="h-3.5 w-3.5 text-[#5A686E]"
                strokeWidth={1.5}
              />
              <select
                aria-label="Sort medicines"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                className="bg-transparent text-xs font-medium text-[#0E171A] focus:outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="purity">Purity Grade</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Precision Catalog Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-serif text-2xl text-[#0E171A] sm:text-3xl">
            Dispensary Formulary
          </h2>
          <span className="font-mono text-xs text-[#5A686E]">
            {filteredAndSorted.length} FORMULATIONS
          </span>
        </div>

        {filteredAndSorted.length === 0 ? (
          <div className="rounded-2xl border border-[#E4E8E7] bg-white px-6 py-16 text-center">
            <p className="font-serif text-xl text-[#0E171A]">
              No formulations match these filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setRxFilter('ALL');
              }}
              className="mt-4 rounded-full bg-[#0B6E63] px-4 py-2 text-xs font-medium text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredAndSorted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
