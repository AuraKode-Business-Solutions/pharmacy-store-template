'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  FileUp,
  RefreshCw,
  Search,
  ShieldCheck,
  Snowflake,
  Stethoscope,
} from 'lucide-react';
import { PHARMACY_CATALOG } from '@/data/pharmacyCatalog';
import { usePharmacyStore } from '@/store/usePharmacyStore';
import { PackagingVisual } from './PackagingVisual';

export function HeroEditorial() {
  const { openSearch, openRxModal, setActiveCategory, setRxFilter } =
    usePharmacyStore();
  const [inlineQuery, setInlineQuery] = useState('');
  const flagship = PHARMACY_CATALOG[0];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openSearch();
  };

  const quickJumpCatalog = (
    cat: 'All' | 'Rx Prescription' | 'Supplements',
    rxMode: 'ALL' | 'OTC' | 'RX'
  ) => {
    setActiveCategory(cat);
    setRxFilter(rxMode);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="border-b border-[#E4E8E7] bg-[#F8F9F8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* === LEFT: EDITORIAL HEADLINE & INTEGRATED INSTANT SEARCH === */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E8E7] bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#0B6E63]">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
              LICENSED DIGITAL DISPENSARY • WHO-GMP
            </div>

            <h1 className="mt-6 font-serif text-4xl leading-[1.06] tracking-tight text-[#0E171A] sm:text-5xl lg:text-[56px]">
              Pharmacy, engineered for{' '}
              <span className="italic text-[#0B6E63]">peace of mind.</span>
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#5A686E] sm:text-base">
              Verified prescription fulfillment, transparent generic bio-equivalents, and clinical longevity formulations—reviewed by licensed pharmacists and delivered via 2-hour cold-chain dispatch.
            </p>

            {/* Integrated Instant Medicine & Symptom Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-8 flex items-center gap-2 rounded-2xl border border-[#E4E8E7] bg-white p-2 shadow-[0_8px_30px_-14px_rgba(14,23,26,0.08)] transition-colors focus-within:border-[#0B6E63]"
            >
              <Search
                className="ml-2.5 h-4 w-4 shrink-0 text-[#5A686E]"
                strokeWidth={1.5}
              />
              <input
                type="text"
                value={inlineQuery}
                onChange={(e) => setInlineQuery(e.target.value)}
                onClick={openSearch}
                readOnly
                placeholder="Search medicine, active salt (Paracetamol), or symptom (Sleep)..."
                className="w-full cursor-pointer bg-transparent py-2 text-xs text-[#0E171A] placeholder:text-[#5A686E] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#0B6E63] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#08544B]"
              >
                Search
              </button>
            </form>

            {/* Clickable Quick-Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => openRxModal(null, false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E8E7] bg-white px-3 py-1.5 text-xs font-medium text-[#0E171A] transition-colors hover:border-[#0B6E63] hover:text-[#0B6E63]"
              >
                <FileUp className="h-3.5 w-3.5 text-[#0B6E63]" strokeWidth={1.5} />
                Upload Prescription
              </button>

              <button
                type="button"
                onClick={() => quickJumpCatalog('Supplements', 'OTC')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E8E7] bg-white px-3 py-1.5 text-xs font-medium text-[#5A686E] transition-colors hover:border-[#0B6E63] hover:text-[#0E171A]"
              >
                Vitamin D3
              </button>

              <button
                type="button"
                onClick={() => quickJumpCatalog('Rx Prescription', 'RX')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E8E7] bg-white px-3 py-1.5 text-xs font-medium text-[#5A686E] transition-colors hover:border-[#0B6E63] hover:text-[#0E171A]"
              >
                <Snowflake className="h-3.5 w-3.5 text-[#0B6E63]" strokeWidth={1.5} />
                Cold-Chain Express
              </button>

              <button
                type="button"
                onClick={() => quickJumpCatalog('All', 'ALL')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E8E7] bg-white px-3 py-1.5 text-xs font-medium text-[#5A686E] transition-colors hover:border-[#0B6E63] hover:text-[#0E171A]"
              >
                <RefreshCw className="h-3.5 w-3.5 text-[#0B6E63]" strokeWidth={1.5} />
                Auto-Refill
              </button>
            </div>
          </div>

          {/* === RIGHT: EDITORIAL CLINICAL BENTO VISUAL === */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Live 2-Hour Cold-Chain Dispatch Status Card */}
              <div className="rounded-2xl border border-[#E4E8E7] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-medium text-[#047857]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" />
                    Active Route
                  </span>
                  <Clock className="h-4 w-4 text-[#5A686E]" strokeWidth={1.5} />
                </div>
                <p className="mt-4 font-serif text-2xl text-[#0E171A]">
                  2-Hour Cold-Chain Dispatch
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#5A686E]">
                  TEMP TELEMETRY: 2.0°C – 8.0°C
                </p>
              </div>

              {/* Verified Pharmacist-on-Duty Availability Badge */}
              <button
                type="button"
                onClick={() => openRxModal(null, true)}
                className="group flex flex-col justify-between rounded-2xl border border-[#E4E8E7] bg-white p-5 text-left transition-colors hover:border-[#0B6E63]/50"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E8E7] bg-[#F8F9F8] px-2.5 py-0.5 text-[11px] font-medium text-[#0E171A]">
                    <Stethoscope
                      className="h-3 w-3 text-[#0B6E63]"
                      strokeWidth={1.5}
                    />
                    Pharmacist on Duty
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-[#5A686E] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0B6E63]"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-[#0E171A]">
                    Dr. Elena Vance, PharmD
                  </p>
                  <p className="mt-0.5 text-xs text-[#5A686E]">
                    Available now for Rx review &amp; drug-interaction checks
                  </p>
                </div>
              </button>

              {/* Studio-Framed Flagship Wellness Card */}
              <Link
                href={`/product/${flagship.slug}`}
                className="group col-span-1 flex flex-col justify-between rounded-2xl border border-[#E4E8E7] bg-white p-5 transition-colors hover:border-[#0B6E63]/50 sm:col-span-2 sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="flex h-48 w-full shrink-0 items-center justify-center rounded-xl bg-[#F1F4F3] sm:w-48">
                  <PackagingVisual product={flagship} size="hero" />
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between sm:mt-0">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-medium text-[#047857]">
                        OTC • Verified
                      </span>
                      <span className="font-mono text-[11px] text-[#5A686E]">
                        {flagship.labPurity} PURITY
                      </span>
                    </div>

                    <p className="mt-3 font-mono text-[11px] tracking-wide text-[#5A686E]">
                      {flagship.genericSalt} • {flagship.defaultDosage}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl text-[#0E171A] group-hover:text-[#0B6E63]">
                      {flagship.name}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5A686E]">
                      {flagship.shortSummary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E4E8E7] pt-3">
                    <span className="font-mono text-sm font-semibold text-[#0E171A]">
                      ${flagship.price.toFixed(2)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0B6E63]">
                      Inspect Formulation
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
