'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  FileText,
  Lock,
  PhoneCall,
  ShieldCheck,
  Snowflake,
  Stethoscope,
  UploadCloud,
  X,
} from 'lucide-react';
import { PHARMACY_CATALOG } from '@/data/pharmacyCatalog';
import { usePharmacyStore } from '@/store/usePharmacyStore';

const VERIFICATION_STAGES = [
  {
    step: 1,
    title: 'Encrypted Upload',
    detail: 'AES-256 HIPAA/GDPR vault ingestion',
    icon: Lock,
  },
  {
    step: 2,
    title: 'Licensed Pharmacist Verification',
    detail: 'Dosage & drug-interaction check (Dr. E. Vance, PharmD)',
    icon: Stethoscope,
  },
  {
    step: 3,
    title: 'Temperature-Controlled Dispatch',
    detail: 'Cold-chain insulated route cleared for fulfillment',
    icon: Snowflake,
  },
] as const;

export function RxUploadModal() {
  const {
    isRxModalOpen,
    closeRxModal,
    rxTargetProductId,
    uploadedRx,
    setUploadedRx,
    advanceRxVerificationStep,
    attachRxToBagItems,
    pharmacistCallback,
    setPharmacistCallback,
    callbackPhone,
    setCallbackPhone,
  } = usePharmacyStore();

  const [isDragging, setIsDragging] = useState(false);
  const [callbackConfirmed, setCallbackConfirmed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const targetProduct = rxTargetProductId
    ? PHARMACY_CATALOG.find((p) => p.id === rxTargetProductId)
    : null;

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isRxModalOpen) closeRxModal();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isRxModalOpen, closeRxModal]);

  const runVerificationSimulation = (fileName: string, fileSize: string) => {
    const detected = targetProduct
      ? [`${targetProduct.name} (${targetProduct.defaultDosage})`]
      : [
          'GlucoStabilize XR — Metformin HCl (500mg)',
          'CardioPure Rosuvastatin (10mg)',
        ];

    setUploadedRx({
      id: `RX-${Math.floor(100000 + Math.random() * 900000)}`,
      fileName,
      fileSize,
      uploadedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      verificationStep: 1,
      detectedItems: detected,
      pharmacistName: 'Dr. Elena Vance, PharmD',
      linkedProductId: rxTargetProductId,
    });

    setTimeout(() => advanceRxVerificationStep(2), 650);
    setTimeout(() => {
      advanceRxVerificationStep(3);
      attachRxToBagItems(fileName, rxTargetProductId);
    }, 1500);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const f = files[0];
    const kb = Math.max(18, Math.round(f.size / 1024));
    runVerificationSimulation(f.name, `${kb} KB`);
  };

  return (
    <AnimatePresence>
      {isRxModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E171A]/35 p-4 backdrop-blur-xs"
          onClick={closeRxModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E4E8E7] bg-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-[#E4E8E7] px-6 py-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-medium text-[#047857]">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                  HIPAA / GDPR Encrypted Vault
                </span>
                <h3 className="mt-2 font-serif text-2xl text-[#0E171A]">
                  {targetProduct
                    ? `Attach Rx for ${targetProduct.name}`
                    : 'Prescription Upload & Clinical Review'}
                </h3>
                <p className="mt-0.5 text-xs text-[#5A686E]">
                  Accepts PDF, JPG, or PNG • Reviewed privately by a licensed PharmD.
                </p>
              </div>
              <button
                type="button"
                onClick={closeRxModal}
                aria-label="Close Rx upload modal"
                className="rounded-lg border border-[#E4E8E7] p-1.5 text-[#5A686E] hover:bg-[#F8F9F8] hover:text-[#0E171A]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              {/* Drag-and-Drop Zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFiles(e.dataTransfer.files);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`cursor-pointer rounded-2xl border border-dashed p-6 text-center transition-colors ${
                  isDragging
                    ? 'border-[#0B6E63] bg-[#0B6E63]/5'
                    : 'border-[#CBD5D3] bg-[#F8F9F8] hover:border-[#0B6E63]/60 hover:bg-[#F1F4F3]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFiles(e.target.files)}
                  className="hidden"
                />
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E8E7] bg-white text-[#0B6E63]">
                  <UploadCloud className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <p className="text-sm font-medium text-[#0E171A]">
                  Drop your prescription here, or click to select a file
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#5A686E]">
                  TLS 1.3 + AES-256 END-TO-END ENCRYPTION
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    runVerificationSimulation('Clinic_Prescription_2026.pdf', '384 KB');
                  }}
                  className="mt-4 rounded-full border border-[#E4E8E7] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#0B6E63] transition-colors hover:border-[#0B6E63]"
                >
                  + Simulate Sample Rx Upload
                </button>
              </div>

              {/* Instant Clinical Verification Preview (Detected Items) */}
              {uploadedRx && (
                <div className="space-y-3 rounded-2xl border border-[#E4E8E7] bg-[#F8F9F8] p-4">
                  <div className="flex items-center justify-between border-b border-[#E4E8E7] pb-3">
                    <div className="flex items-center gap-2.5">
                      <FileText
                        className="h-4 w-4 text-[#0B6E63]"
                        strokeWidth={1.5}
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#0E171A]">
                          {uploadedRx.fileName}
                        </p>
                        <p className="font-mono text-[10px] text-[#5A686E]">
                          {uploadedRx.id} • {uploadedRx.fileSize} • {uploadedRx.uploadedAt}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#047857]">
                      {uploadedRx.verificationStep === 3 ? 'VERIFIED' : 'VERIFYING'}
                    </span>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-[#5A686E] uppercase">
                      Detected Prescription Items
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {uploadedRx.detectedItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-center justify-between rounded-lg border border-[#E4E8E7] bg-white px-3 py-2 text-xs font-medium text-[#0E171A]"
                        >
                          <span>{item}</span>
                          <span className="font-mono text-[10px] text-[#047857]">
                            MATCHED
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* 3-Step Animated Progress Tracker */}
              <div className="rounded-2xl border border-[#E4E8E7] bg-white p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-[#5A686E] uppercase">
                    Verification Progress
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#0B6E63]">
                    {uploadedRx
                      ? `Step ${uploadedRx.verificationStep} of 3`
                      : 'Ready for Upload'}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {VERIFICATION_STAGES.map((stage) => {
                    const Icon = stage.icon;
                    const cur = uploadedRx?.verificationStep ?? 0;
                    const done = cur >= stage.step;

                    return (
                      <div
                        key={stage.step}
                        className={`flex items-center gap-3 rounded-xl border p-3 transition-all duration-300 ${
                          done
                            ? 'border-[#0B6E63]/30 bg-[#F8F9F8]'
                            : 'border-[#E4E8E7]/60 opacity-55'
                        }`}
                      >
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                            done
                              ? 'bg-[#0B6E63] text-white'
                              : 'border border-[#E4E8E7] bg-white text-[#5A686E]'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                          ) : (
                            <Icon className="h-4 w-4" strokeWidth={1.5} />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-[#0E171A]">
                            {stage.step}. {stage.title}
                          </p>
                          <p className="text-[11px] text-[#5A686E]">
                            {stage.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 24/7 Licensed Pharmacist Consult Toggle */}
              <div className="rounded-2xl border border-[#E4E8E7] bg-[#F8F9F8] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <PhoneCall
                      className="h-4 w-4 text-[#0B6E63]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#0E171A]">
                        Talk to a Licensed Pharmacist
                      </p>
                      <p className="text-[11px] text-[#5A686E]">
                        Request a 12-minute clinical callback
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={pharmacistCallback}
                    onClick={() => {
                      setPharmacistCallback(!pharmacistCallback);
                      setCallbackConfirmed(false);
                    }}
                    className={`relative h-6 w-11 rounded-full transition-colors ${
                      pharmacistCallback ? 'bg-[#0B6E63]' : 'bg-[#CBD5D3]'
                    }`}
                  >
                    <span
                      className={`block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                        pharmacistCallback ? 'translate-x-5.5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>

                {pharmacistCallback && (
                  <div className="mt-3 flex flex-col gap-2 border-t border-[#E4E8E7] pt-3 sm:flex-row">
                    <input
                      type="tel"
                      value={callbackPhone}
                      onChange={(e) => setCallbackPhone(e.target.value)}
                      placeholder="+1 (555) 390-4412"
                      className="flex-1 rounded-xl border border-[#E4E8E7] bg-white px-3 py-2 font-mono text-xs text-[#0E171A] focus:border-[#0B6E63] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setCallbackConfirmed(true)}
                      className="rounded-xl bg-[#0E171A] px-4 py-2 text-xs font-medium text-white hover:bg-[#0B6E63]"
                    >
                      {callbackConfirmed ? 'Scheduled ✓' : 'Request Call'}
                    </button>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={closeRxModal}
                  className="rounded-full border border-[#E4E8E7] px-4 py-2 text-xs font-medium text-[#5A686E] hover:bg-[#F8F9F8]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={closeRxModal}
                  disabled={!uploadedRx || uploadedRx.verificationStep < 3}
                  className="rounded-full bg-[#0B6E63] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#08544B] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {uploadedRx?.verificationStep === 3
                    ? 'Confirm Verified Rx'
                    : 'Upload Rx to Continue'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
