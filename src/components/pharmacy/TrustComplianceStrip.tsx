import React from 'react';
import { Award, Lock, QrCode, Stethoscope } from 'lucide-react';
import { TRUST_PILLARS } from '@/data/pharmacyCatalog';

const ICONS = [Award, QrCode, Lock, Stethoscope];

export function TrustComplianceStrip() {
  return (
    <section className="border-t border-[#E4E8E7] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[10px] font-semibold tracking-widest text-[#0B6E63] uppercase">
              Clinical Assurance
            </span>
            <h2 className="mt-1 font-serif text-2xl text-[#0E171A] sm:text-3xl">
              Dispensed to global healthcare standards.
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#5A686E]">
            AUDIT // WHO-GMP • HIPAA • GDPR
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={pillar.code}
                className="rounded-2xl border border-[#E4E8E7] bg-[#F8F9F8] p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E8E7] bg-white text-[#0B6E63]">
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-[10px] font-medium text-[#5A686E]">
                    {pillar.code}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#0E171A]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A686E]">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
