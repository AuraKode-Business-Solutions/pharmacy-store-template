'use client';

import React from 'react';
import {
  Activity,
  ArrowUpRight,
  FileCheck2,
  Pill,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { usePharmacyStore } from '@/store/usePharmacyStore';

export function HealthGoalsBento() {
  const { setActiveCategory, setRxFilter, setOnlyDiagnostics, openRxModal } =
    usePharmacyStore();

  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[10px] font-semibold tracking-widest text-[#0B6E63] uppercase">
            Care Pathways
          </span>
          <h2 className="mt-1.5 font-serif text-3xl tracking-tight text-[#0E171A] sm:text-4xl">
            Guided health goals, structured cleanly.
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-[#5A686E]">
          Navigate directly to verified clinical protocols—from recurring prescriptions to daily micronutrient care.
        </p>
      </div>

      {/* Asymmetric 12-Column Editorial Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        {/* 1. Prescription Refills (Featured Large Card) */}
        <button
          type="button"
          onClick={() => {
            setActiveCategory('Rx Prescription');
            setRxFilter('RX');
            scrollToCatalog();
          }}
          className="group flex flex-col justify-between rounded-2xl border border-[#E4E8E7] bg-white p-6 text-left transition-colors hover:border-[#0B6E63]/50 md:col-span-3 lg:col-span-5"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-medium text-[#B45309]">
              Rx Care
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-[#5A686E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B6E63]"
              strokeWidth={1.5}
            />
          </div>
          <div className="mt-8">
            <FileCheck2 className="mb-3 h-5 w-5 text-[#0B6E63]" strokeWidth={1.5} />
            <h3 className="font-serif text-2xl text-[#0E171A]">
              Prescription Refills
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5A686E]">
              Upload an Rx once for automated 30-day cycles, interaction checks, and insurance/HSA billing.
            </p>
          </div>
        </button>

        {/* 2. Daily Longevity & Vitamins */}
        <button
          type="button"
          onClick={() => {
            setActiveCategory('Supplements');
            setRxFilter('OTC');
            scrollToCatalog();
          }}
          className="group flex flex-col justify-between rounded-2xl border border-[#E4E8E7] bg-white p-6 text-left transition-colors hover:border-[#0B6E63]/50 md:col-span-3 lg:col-span-4"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-medium text-[#047857]">
              OTC • Bioavailable
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-[#5A686E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B6E63]"
              strokeWidth={1.5}
            />
          </div>
          <div className="mt-8">
            <Pill className="mb-3 h-5 w-5 text-[#0B6E63]" strokeWidth={1.5} />
            <h3 className="font-serif text-2xl text-[#0E171A]">
              Daily Longevity &amp; Vitamins
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5A686E]">
              USP-verified micronutrients in UV-shielded amber vessels.
            </p>
          </div>
        </button>

        {/* 3. Clinical Dermatology */}
        <button
          type="button"
          onClick={() => {
            setActiveCategory('Derma Care');
            setRxFilter('ALL');
            scrollToCatalog();
          }}
          className="group flex flex-col justify-between rounded-2xl border border-[#E4E8E7] bg-[#F1F4F3] p-6 text-left transition-colors hover:border-[#0B6E63]/50 md:col-span-2 lg:col-span-3"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold text-[#5A686E] uppercase">
              Dermatology
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-[#5A686E] group-hover:text-[#0B6E63]"
              strokeWidth={1.5}
            />
          </div>
          <div className="mt-8">
            <Sparkles className="mb-3 h-5 w-5 text-[#0B6E63]" strokeWidth={1.5} />
            <h3 className="font-serif text-xl text-[#0E171A]">
              Clinical Dermatology
            </h3>
            <p className="mt-1 text-xs text-[#5A686E]">
              Micro-encapsulated retinoids &amp; azelaic barrier therapies.
            </p>
          </div>
        </button>

        {/* 4. Diagnostics & Devices */}
        <button
          type="button"
          onClick={() => {
            setOnlyDiagnostics(true);
            scrollToCatalog();
          }}
          className="group flex flex-col justify-between rounded-2xl border border-[#E4E8E7] bg-white p-6 text-left transition-colors hover:border-[#0B6E63]/50 md:col-span-2 lg:col-span-6"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold text-[#5A686E] uppercase">
              ISO 13485 • Telemetry
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-[#5A686E] group-hover:text-[#0B6E63]"
              strokeWidth={1.5}
            />
          </div>
          <div className="mt-6 flex items-start gap-4">
            <Activity className="mt-1 h-5 w-5 shrink-0 text-[#0B6E63]" strokeWidth={1.5} />
            <div>
              <h3 className="font-serif text-2xl text-[#0E171A]">
                Diagnostics &amp; Devices
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5A686E]">
                Continuous metabolic biosensors and clinically calibrated home monitoring kits.
              </p>
            </div>
          </div>
        </button>

        {/* 5. 24/7 Licensed Pharmacist Consult */}
        <button
          type="button"
          onClick={() => openRxModal(null, true)}
          className="group flex flex-col justify-between rounded-2xl border border-[#0B6E63]/25 bg-[#0B6E63] p-6 text-left text-white transition-colors hover:bg-[#08544B] md:col-span-2 lg:col-span-6"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white uppercase">
              24/7 Clinical Support
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-white/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </div>
          <div className="mt-6 flex items-start gap-4">
            <Stethoscope className="mt-1 h-5 w-5 shrink-0 text-white" strokeWidth={1.5} />
            <div>
              <h3 className="font-serif text-2xl text-white">
                24/7 Licensed Pharmacist Consult
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/80">
                Private drug-interaction screening, dosage titration questions, and generic bio-equivalent advice within 12 minutes.
              </p>
            </div>
          </div>
        </button>
      </div>
    </section>
  );
}
