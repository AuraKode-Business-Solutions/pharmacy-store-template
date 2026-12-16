'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  FileUp,
  MapPin,
  Plus,
  RefreshCw,
  ShieldCheck,
  Snowflake,
  ZoomIn,
} from 'lucide-react';
import { PharmacyProduct } from '@/data/pharmacyCatalog';
import { usePharmacyStore } from '@/store/usePharmacyStore';
import { PackagingVisual } from './PackagingVisual';

type GalleryTab = 'vessel' | 'assay' | 'molecule';
type ClinicalTab = 'composition' | 'safety' | 'generics';

export function ProductDetailClient({ product }: { product: PharmacyProduct }) {
  const { addToBag, openRxModal, uploadedRx } = usePharmacyStore();

  const [galleryTab, setGalleryTab] = useState<GalleryTab>('vessel');
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50, active: false });

  const [selectedDosage, setSelectedDosage] = useState(product.defaultDosage);
  const [selectedPackIdx, setSelectedPackIdx] = useState(product.defaultPackIndex);
  const [autoRefill, setAutoRefill] = useState(true);

  const [zipCode, setZipCode] = useState('10001');
  const [etaResult, setEtaResult] = useState<string | null>(
    `Available for ${product.deliveryEta} (ZIP 10001)`
  );

  const [clinicalTab, setClinicalTab] = useState<ClinicalTab>('composition');

  const selectedPack =
    product.packSizes[selectedPackIdx] ?? product.packSizes[0];
  const basePrice = product.price * selectedPack.multiplier;
  const finalPrice = autoRefill ? basePrice * 0.85 : basePrice;

  const hasVerifiedRx =
    uploadedRx?.verificationStep === 3 &&
    (!uploadedRx.linkedProductId || uploadedRx.linkedProductId === product.id);

  const handleCheckEta = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = zipCode.trim();
    if (!cleaned) return;
    const isMetro = cleaned.startsWith('1') || cleaned.startsWith('9') || cleaned.startsWith('8');
    setEtaResult(
      isMetro
        ? `2-Hour Cold-Chain Express verified for ${cleaned} — Today, 6:00 PM – 8:00 PM`
        : `Next-Morning Thermal Courier verified for ${cleaned} — Tomorrow by 10:30 AM`
    );
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#E4E8E7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0E171A] transition-colors hover:border-[#0B6E63] hover:text-[#0B6E63]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          Back to Dispensary
        </Link>

        <span className="font-mono text-[11px] text-[#5A686E]">
          {product.category.toUpperCase()} // {product.batchId}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* === LEFT COLUMN: EDITORIAL GALLERY + VERIFIED BATCH CARD === */}
        <div className="space-y-5 lg:col-span-6">
          {/* Clean Editorial Gallery with Zoom-on-Hover */}
          <div className="overflow-hidden rounded-2xl border border-[#E4E8E7] bg-white">
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setZoomOrigin({ x, y, active: true });
              }}
              onMouseLeave={() =>
                setZoomOrigin((prev) => ({ ...prev, active: false }))
              }
              className="relative flex h-[380px] items-center justify-center overflow-hidden bg-[#F1F4F3] sm:h-[440px]"
            >
              <div className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#E4E8E7] bg-white/90 px-2.5 py-1 font-mono text-[10px] text-[#5A686E]">
                <ZoomIn className="h-3 w-3" strokeWidth={1.5} />
                HOVER TO INSPECT
              </div>

              {galleryTab === 'vessel' && (
                <div
                  className="transition-transform duration-300 ease-out"
                  style={{
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    transform: zoomOrigin.active ? 'scale(1.38)' : 'scale(1)',
                  }}
                >
                  <PackagingVisual product={product} size="gallery" />
                </div>
              )}

              {galleryTab === 'assay' && (
                <div className="mx-6 w-full max-w-md rounded-2xl border border-[#E4E8E7] bg-white p-6 shadow-xs">
                  <div className="flex items-center justify-between border-b border-[#E4E8E7] pb-3">
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-[#0B6E63] uppercase">
                      Certificate of Analysis
                    </span>
                    <span className="font-mono text-[10px] text-[#5A686E]">
                      {product.batchId}
                    </span>
                  </div>
                  <div className="mt-4 space-y-2.5 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#5A686E]">Active Assay</span>
                      <span className="font-semibold text-[#0E171A]">
                        {product.labPurity}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5A686E]">Monograph</span>
                      <span className="text-[#0E171A]">{product.uspGrade}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5A686E]">Heavy Metals</span>
                      <span className="text-[#047857]">ND (&lt; 0.05 ppm)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5A686E]">Microbial Screen</span>
                      <span className="text-[#047857]">PASS (USP &lt;61&gt;)</span>
                    </div>
                  </div>
                </div>
              )}

              {galleryTab === 'molecule' && (
                <div className="mx-6 w-full max-w-md rounded-2xl border border-[#E4E8E7] bg-white p-6">
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-[#0B6E63] uppercase">
                    Active Pharmacopoeia Profile
                  </span>
                  <p className="mt-2 font-serif text-2xl text-[#0E171A]">
                    {product.genericSalt}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A686E]">
                    {product.compositionDetails}
                  </p>
                  <div className="mt-4 rounded-xl bg-[#F8F9F8] p-3 font-mono text-[11px] text-[#0E171A]">
                    STORAGE: {product.storageTemp}
                  </div>
                </div>
              )}
            </div>

            {/* Gallery View Switcher */}
            <div className="grid grid-cols-3 divide-x divide-[#E4E8E7] border-t border-[#E4E8E7] bg-white">
              {(
                [
                  { id: 'vessel', label: 'Studio Vessel' },
                  { id: 'assay', label: 'Purity Assay' },
                  { id: 'molecule', label: 'Active Salt' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGalleryTab(tab.id)}
                  className={`py-3 text-xs font-medium transition-colors ${
                    galleryTab === tab.id
                      ? 'bg-[#F8F9F8] text-[#0B6E63]'
                      : 'text-[#5A686E] hover:text-[#0E171A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Verified Batch & Lab Purity Card */}
          <div className="rounded-2xl border border-[#E4E8E7] bg-white p-5">
            <div className="flex items-center justify-between border-b border-[#E4E8E7] pb-3.5">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#0B6E63]" strokeWidth={1.5} />
                <span className="text-xs font-semibold text-[#0E171A]">
                  Verified Batch &amp; Lab Purity
                </span>
              </div>
              <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#047857]">
                WHO-GMP CERTIFIED
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="font-mono text-[10px] text-[#5A686E] uppercase">
                  Batch ID
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[#0E171A]">
                  {product.batchId}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#5A686E] uppercase">
                  Expiry
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[#0E171A]">
                  {product.expiryDate}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#5A686E] uppercase">
                  Purity Assay
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[#0B6E63]">
                  {product.labPurity}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#5A686E] uppercase">
                  Standard
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[#0E171A]">
                  {product.uspGrade}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* === RIGHT COLUMN (STICKY): PURCHASE & DOSAGE CONTROLS === */}
        <div className="lg:col-span-6">
          <div className="sticky top-24 space-y-6 rounded-2xl border border-[#E4E8E7] bg-white p-6 sm:p-8">
            {/* Status & Brand */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {product.isRx ? (
                  <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-medium text-[#B45309]">
                    Rx Required • Pharmacist Review
                  </span>
                ) : (
                  <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#047857]">
                    OTC • Verified In Stock
                  </span>
                )}
              </div>
              <span className="font-mono text-[11px] text-[#5A686E]">
                {product.brandLine}
              </span>
            </div>

            {/* Name & Monospace Composition */}
            <div>
              <h1 className="font-serif text-3xl tracking-tight text-[#0E171A] sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-2 font-mono text-xs tracking-wide text-[#5A686E]">
                COMPOSITION: <span className="text-[#0E171A]">{product.genericSalt}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5A686E]">
                {product.clinicalDescription}
              </p>
            </div>

            {/* Dosage Strength Selector */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0E171A]">
                  Dosage Strength
                </span>
                <span className="font-mono text-xs text-[#0B6E63]">
                  {selectedDosage}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {product.dosages.map((dose) => {
                  const active = selectedDosage === dose;
                  return (
                    <button
                      key={dose}
                      type="button"
                      onClick={() => setSelectedDosage(dose)}
                      className={`rounded-xl border py-2.5 font-mono text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#0E171A] bg-[#0E171A] text-white'
                          : 'border-[#E4E8E7] bg-[#F8F9F8] text-[#0E171A] hover:border-[#0B6E63]'
                      }`}
                    >
                      {dose}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pack Size Selector */}
            <div>
              <span className="mb-2 block text-xs font-semibold text-[#0E171A]">
                Pack Size
              </span>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {product.packSizes.map((pack, idx) => {
                  const active = selectedPackIdx === idx;
                  return (
                    <button
                      key={pack.label}
                      type="button"
                      onClick={() => setSelectedPackIdx(idx)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#0B6E63] bg-[#F8F9F8] ring-1 ring-[#0B6E63]'
                          : 'border-[#E4E8E7] bg-white hover:bg-[#F8F9F8]'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-[#0E171A]">
                        {pack.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#5A686E]">
                        ${(product.price * pack.multiplier).toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* One-Click Auto-Refill Toggle */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#E4E8E7] bg-[#F8F9F8] p-4">
              <div className="flex items-center gap-3">
                <RefreshCw
                  className="h-4 w-4 shrink-0 text-[#0B6E63]"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs font-semibold text-[#0E171A]">
                    Deliver every 30 days — Save 15% &amp; never run out
                  </p>
                  <p className="text-[11px] text-[#5A686E]">
                    Skip, adjust dosage, or cancel in one click anytime
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoRefill}
                onClick={() => setAutoRefill(!autoRefill)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  autoRefill ? 'bg-[#0B6E63]' : 'bg-[#CBD5D3]'
                }`}
              >
                <span
                  className={`block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                    autoRefill ? 'translate-x-5.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Cold-Chain Delivery ETA Checker */}
            <div className="rounded-2xl border border-[#E4E8E7] bg-[#F8F9F8] p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E171A]">
                  <Snowflake
                    className="h-3.5 w-3.5 text-[#0B6E63]"
                    strokeWidth={1.5}
                  />
                  Cold-Chain Delivery ETA Checker
                </span>
                <span className="font-mono text-[10px] text-[#5A686E]">
                  {product.storageTemp}
                </span>
              </div>

              <form onSubmit={handleCheckEta} className="mt-2.5 flex gap-2">
                <div className="relative flex-1">
                  <MapPin
                    className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5A686E]"
                    strokeWidth={1.5}
                  />
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="Enter ZIP / PIN code"
                    className="w-full rounded-xl border border-[#E4E8E7] bg-white py-2 pl-8 pr-3 font-mono text-xs text-[#0E171A] focus:border-[#0B6E63] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl border border-[#E4E8E7] bg-white px-4 py-2 text-xs font-medium text-[#0E171A] hover:border-[#0B6E63] hover:text-[#0B6E63]"
                >
                  Check
                </button>
              </form>

              {etaResult && (
                <p className="mt-2 text-[11px] font-medium text-[#0B6E63]">
                  {etaResult}
                </p>
              )}
            </div>

            {/* Dynamic Price & Primary CTA */}
            <div className="border-t border-[#E4E8E7] pt-5">
              <div className="mb-4 flex items-baseline justify-between">
                <div>
                  <span className="font-mono text-2xl font-semibold text-[#0E171A]">
                    ${finalPrice.toFixed(2)}
                  </span>
                  {autoRefill && (
                    <span className="ml-2 font-mono text-xs text-[#5A686E] line-through">
                      ${basePrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <span className="font-mono text-[11px] text-[#047857]">
                  HSA / FSA ELIGIBLE
                </span>
              </div>

              {product.isRx && !hasVerifiedRx ? (
                <button
                  type="button"
                  onClick={() => openRxModal(product.id, false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0E171A] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#0B6E63]"
                >
                  <FileUp className="h-4 w-4" strokeWidth={1.5} />
                  Upload Rx to Order ({selectedDosage})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    addToBag({
                      product,
                      dosage: selectedDosage,
                      packIndex: selectedPackIdx,
                      autoRefill,
                      rxFileName: uploadedRx?.fileName,
                    })
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0B6E63] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#08544B]"
                >
                  {hasVerifiedRx ? (
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Plus className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  {hasVerifiedRx
                    ? `Add Verified Rx to Bag — $${finalPrice.toFixed(2)}`
                    : `Add to Pharmacy Bag — $${finalPrice.toFixed(2)}`}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* === BELOW THE FOLD: TABBED CLINICAL BREAKDOWN === */}
      <section className="mt-14 rounded-2xl border border-[#E4E8E7] bg-white">
        <div className="flex flex-wrap border-b border-[#E4E8E7] px-4 sm:px-6">
          {(
            [
              {
                id: 'composition',
                label: 'Composition & Dosage Guidelines',
              },
              {
                id: 'safety',
                label: 'Safety, Side Effects & Drug Interactions',
              },
              {
                id: 'generics',
                label: 'Bio-Equivalent Generic Alternatives',
              },
            ] as const
          ).map((tab) => {
            const active = clinicalTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setClinicalTab(tab.id)}
                className={`border-b-2 px-4 py-4 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'border-[#0B6E63] text-[#0B6E63]'
                    : 'border-transparent text-[#5A686E] hover:text-[#0E171A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6 sm:p-8">
          {clinicalTab === 'composition' && (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[#0B6E63] uppercase">
                  Active &amp; Excipient Composition
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0E171A]">
                  {product.compositionDetails}
                </p>
              </div>
              <div className="rounded-xl border border-[#E4E8E7] bg-[#F8F9F8] p-5">
                <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[#0E171A] uppercase">
                  Administration &amp; Dosage Guidelines
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5A686E]">
                  {product.dosageGuidelines}
                </p>
                <p className="mt-3 font-mono text-[11px] text-[#5A686E]">
                  {product.storageVerification}
                </p>
              </div>
            </div>
          )}

          {clinicalTab === 'safety' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[#FEF3C7] bg-[#FEF3C7]/45 p-5">
                <div className="flex items-center gap-2 text-[#B45309]">
                  <AlertTriangle className="h-4 w-4" strokeWidth={1.5} />
                  <h3 className="text-xs font-semibold uppercase">
                    Drug Interactions &amp; Contraindications
                  </h3>
                </div>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#0E171A]">
                  {product.safetyInteractions.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 rounded-xl border border-[#E4E8E7] bg-[#F8F9F8] p-5">
                <div>
                  <h3 className="text-xs font-semibold text-[#0E171A] uppercase">
                    Expected Tolerability Profile
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#5A686E]">
                    {product.sideEffects.common.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-[#E4E8E7] pt-3">
                  <h4 className="text-xs font-semibold text-[#0E171A] uppercase">
                    When to Consult a Clinician
                  </h4>
                  <ul className="mt-1.5 space-y-1.5 text-xs text-[#5A686E]">
                    {product.sideEffects.precautions.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {clinicalTab === 'generics' && (
            <div>
              {product.genericAlternatives.length === 0 ? (
                <div className="rounded-xl border border-[#E4E8E7] bg-[#F8F9F8] p-6 text-center">
                  <p className="text-sm font-medium text-[#0E171A]">
                    Proprietary Hardware / Class II Diagnostic
                  </p>
                  <p className="mt-1 text-xs text-[#5A686E]">
                    No generic substitution applies to calibrated medical biosensors.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Brand / Formulated Reference Card */}
                  <div className="rounded-xl border border-[#E4E8E7] bg-[#F8F9F8] p-5">
                    <span className="font-mono text-[10px] font-semibold text-[#5A686E] uppercase">
                      Selected Formulation
                    </span>
                    <h3 className="mt-1 font-serif text-xl text-[#0E171A]">
                      {product.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#5A686E]">
                      {product.genericSalt} • {product.defaultDosage}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#E4E8E7] pt-3">
                      <span className="font-mono text-xs text-[#5A686E]">
                        {product.uspGrade}
                      </span>
                      <span className="font-mono text-base font-semibold text-[#0E171A]">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Bio-Equivalent Alternatives */}
                  {product.genericAlternatives.map((alt) => (
                    <div
                      key={alt.name}
                      className="flex flex-col justify-between rounded-xl border border-[#0B6E63]/35 bg-white p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#047857]">
                            <ShieldCheck className="h-3 w-3" strokeWidth={1.5} />
                            SAVE {alt.savingsPct}%
                          </span>
                          <span className="font-mono text-[10px] text-[#5A686E]">
                            {alt.certification}
                          </span>
                        </div>
                        <h3 className="mt-2 font-serif text-xl text-[#0E171A]">
                          {alt.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#5A686E]">
                          Manufactured by {alt.manufacturer}
                        </p>
                        <p className="mt-2 font-mono text-xs text-[#0E171A]">
                          Same Salt: {alt.salt} ({alt.dosage})
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#E4E8E7] pt-3">
                        <span className="font-mono text-base font-semibold text-[#0B6E63]">
                          ${alt.price.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => openRxModal(product.id, true)}
                          className="rounded-full border border-[#0B6E63] px-3.5 py-1.5 text-xs font-medium text-[#0B6E63] transition-colors hover:bg-[#0B6E63] hover:text-white"
                        >
                          Verify Generic Substitution
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
