'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  FileUp,
  FlaskConical,
  Plus,
  Search,
  Snowflake,
  X,
} from 'lucide-react';
import { PHARMACY_CATALOG, PharmacyProduct } from '@/data/pharmacyCatalog';
import { usePharmacyStore } from '@/store/usePharmacyStore';

const SUGGESTED_QUERIES = [
  'Paracetamol',
  'Cholecalciferol',
  'Migraine',
  'Sleep',
  'Immunity',
];

export function CommandSearchModal() {
  const { isSearchOpen, closeSearch, addToBag, openRxModal } = usePharmacyStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo<PharmacyProduct[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PHARMACY_CATALOG;
    return PHARMACY_CATALOG.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.genericSalt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.symptoms.some((s) => s.toLowerCase().includes(q)) ||
        p.batchId.toLowerCase().includes(q)
      );
    });
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0E171A]/35 px-4 pt-16 backdrop-blur-xs sm:pt-24"
          onClick={closeSearch}
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E4E8E7] bg-white shadow-2xl"
          >
            {/* Command Input */}
            <div className="flex items-center gap-3 border-b border-[#E4E8E7] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#0B6E63]" strokeWidth={1.5} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by medicine name, active salt (Paracetamol), or symptom (Migraine)..."
                className="w-full bg-transparent text-sm text-[#0E171A] placeholder:text-[#5A686E] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="rounded-md px-2 py-1 text-xs text-[#5A686E] hover:bg-[#F1F4F3]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close command palette"
                className="rounded-lg border border-[#E4E8E7] p-1.5 text-[#5A686E] hover:bg-[#F8F9F8] hover:text-[#0E171A]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap items-center gap-2 border-b border-[#E4E8E7] bg-[#F8F9F8] px-4 py-2.5">
              <span className="font-mono text-[10px] font-medium tracking-wider text-[#5A686E] uppercase">
                Try:
              </span>
              {SUGGESTED_QUERIES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-full border border-[#E4E8E7] bg-white px-2.5 py-0.5 text-xs text-[#0E171A] transition-colors hover:border-[#0B6E63] hover:text-[#0B6E63]"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Instant Filtered Results */}
            <div className="max-h-[58vh] divide-y divide-[#E4E8E7] overflow-y-auto">
              {results.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <FlaskConical
                    className="mx-auto mb-2.5 h-7 w-7 text-[#5A686E]/60"
                    strokeWidth={1.5}
                  />
                  <p className="font-serif text-lg text-[#0E171A]">
                    No medicine matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#5A686E]">
                    Search by active molecule or upload your prescription directly for pharmacist sourcing.
                  </p>
                </div>
              ) : (
                results.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col gap-3 px-4 py-3.5 transition-colors hover:bg-[#F8F9F8] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={closeSearch}
                      className="group flex-1 focus:outline-none"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-base text-[#0E171A] group-hover:text-[#0B6E63]">
                          {product.name}
                        </span>
                        {product.isRx ? (
                          <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-medium text-[#B45309]">
                            Rx Required
                          </span>
                        ) : (
                          <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-medium text-[#047857]">
                            OTC
                          </span>
                        )}
                        {product.coldChainRequired && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#0B6E63]">
                            <Snowflake className="h-3 w-3" strokeWidth={1.5} />
                            Cold-Chain
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] text-[#5A686E]">
                        {product.genericSalt} • {product.defaultDosage}
                      </p>
                    </Link>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <span className="mr-1 font-mono text-xs font-semibold text-[#0E171A]">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.isRx ? (
                        <button
                          type="button"
                          onClick={() => {
                            closeSearch();
                            openRxModal(product.id, false);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#0E171A] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0B6E63]"
                        >
                          <FileUp className="h-3 w-3" strokeWidth={1.5} />
                          Upload Rx
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            addToBag({ product });
                            closeSearch();
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-[#0B6E63] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#08544B]"
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.5} />
                          Quick Add
                        </button>
                      )}
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={closeSearch}
                        aria-label={`View ${product.name}`}
                        className="rounded-full border border-[#E4E8E7] p-1.5 text-[#5A686E] hover:bg-white hover:text-[#0E171A]"
                      >
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
