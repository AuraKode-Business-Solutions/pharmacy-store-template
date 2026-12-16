'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { usePharmacyStore } from '@/store/usePharmacyStore';

export function Footer() {
  const { openRxModal } = usePharmacyStore();

  return (
    <footer className="border-t border-[#E4E8E7] bg-[#F8F9F8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-2xl tracking-tight text-[#0E171A]">
                Aether
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#5A686E] uppercase">
                Apothecary
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#5A686E]">
              A calm clinical pharmacy pairing licensed pharmacist oversight, serialized batch provenance, and 2-hour cold-chain fulfillment.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E4E8E7] bg-white px-3 py-1.5 font-mono text-[11px] text-[#0B6E63]">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
              WHO-GMP • HIPAA / GDPR VERIFIED
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-[10px] font-semibold tracking-widest text-[#0E171A] uppercase">
              Dispensary
            </h4>
            <ul className="mt-3 space-y-2.5 text-xs text-[#5A686E]">
              <li>
                <Link href="/#catalog" className="hover:text-[#0B6E63]">
                  All Formulations
                </Link>
              </li>
              <li>
                <Link
                  href="/product/helios-d3-k2-liposomal"
                  className="hover:text-[#0B6E63]"
                >
                  Helios D3 + K2
                </Link>
              </li>
              <li>
                <Link
                  href="/product/metformin-xr-precision"
                  className="hover:text-[#0B6E63]"
                >
                  GlucoStabilize XR
                </Link>
              </li>
              <li>
                <Link
                  href="/product/pulsecore-biosensor-cgm"
                  className="hover:text-[#0B6E63]"
                >
                  PulseCore Biosensor
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-[10px] font-semibold tracking-widest text-[#0E171A] uppercase">
              Clinical Care
            </h4>
            <ul className="mt-3 space-y-2.5 text-xs text-[#5A686E]">
              <li>
                <button
                  type="button"
                  onClick={() => openRxModal(null, false)}
                  className="hover:text-[#0B6E63]"
                >
                  Upload Prescription
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openRxModal(null, true)}
                  className="hover:text-[#0B6E63]"
                >
                  24/7 Pharmacist Consult
                </button>
              </li>
              <li>Cold-Chain Telemetry</li>
              <li>Auto-Refill Protocol</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-[10px] font-semibold tracking-widest text-[#0E171A] uppercase">
              Regulatory
            </h4>
            <ul className="mt-3 space-y-2.5 font-mono text-[11px] text-[#5A686E]">
              <li>HIPAA Privacy Notice</li>
              <li>GDPR Article 9 Safeguards</li>
              <li>DSCSA Batch Traceability</li>
              <li>WCAG AA+ Accessibility</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E4E8E7] pt-6 text-[11px] text-[#5A686E] sm:flex-row sm:items-center">
          <p>
            © 2026 Aether Clinical Apothecary. Dispensed exclusively under licensed pharmacist verification.
          </p>
          <span className="font-mono text-[10px]">
            VERIFIED CLINICAL EDITION
          </span>
        </div>
      </div>
    </footer>
  );
}
