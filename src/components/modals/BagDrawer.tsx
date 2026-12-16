'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  HeartPulse,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  Snowflake,
  Trash2,
  X,
} from 'lucide-react';
import { PHARMACY_CATALOG } from '@/data/pharmacyCatalog';
import {
  BagItem,
  FREE_COLD_CHAIN_THRESHOLD,
  usePharmacyStore,
} from '@/store/usePharmacyStore';

export function BagDrawer() {
  const {
    isBagOpen,
    closeBag,
    bag,
    updateItemQuantity,
    toggleItemAutoRefill,
    removeBagItem,
    openRxModal,
    isCheckoutOpen,
    openCheckout,
    closeCheckout,
    clearBag,
  } = usePharmacyStore();

  const [paymentMethod, setPaymentMethod] = useState<
    'hsa' | 'insurance' | 'card' | 'upi'
  >('hsa');
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isCheckoutOpen) closeCheckout();
        else if (isBagOpen) closeBag();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isBagOpen, isCheckoutOpen, closeBag, closeCheckout]);

  const subtotal = bag.reduce((sum, item) => {
    const effective = item.autoRefill ? item.unitPrice * 0.85 : item.unitPrice;
    return sum + effective * item.quantity;
  }, 0);

  const rxItems = bag.filter((i) => i.isRx);
  const otcItems = bag.filter((i) => !i.isRx);

  const progressPct = Math.min(
    100,
    Math.round((subtotal / FREE_COLD_CHAIN_THRESHOLD) * 100)
  );
  const remaining = Math.max(0, FREE_COLD_CHAIN_THRESHOLD - subtotal);
  const missingRx = rxItems.some((item) => !item.rxAttached);

  const renderBagItem = (item: BagItem) => {
    const product = PHARMACY_CATALOG.find((p) => p.id === item.productId);
    if (!product) return null;
    const effective = item.autoRefill ? item.unitPrice * 0.85 : item.unitPrice;

    return (
      <div
        key={item.key}
        className="rounded-2xl border border-[#E4E8E7] bg-white p-4"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif text-base text-[#0E171A]">
                {product.name}
              </h3>
              {item.isRx ? (
                <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-medium text-[#B45309]">
                  Rx
                </span>
              ) : (
                <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-medium text-[#047857]">
                  OTC
                </span>
              )}
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-[#5A686E]">
              {item.dosage} • {item.packLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={() => removeBagItem(item.key)}
            aria-label={`Remove ${product.name}`}
            className="rounded-md p-1 text-[#5A686E] hover:bg-[#F8F9F8] hover:text-rose-700"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Inline Attach Prescription Prompt if Missing */}
        {item.isRx && (
          <div className="mt-2.5">
            {item.rxAttached ? (
              <div className="flex items-center gap-1.5 rounded-lg bg-[#ECFDF5] px-2.5 py-1.5 text-[11px] font-medium text-[#047857]">
                <FileCheck2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Rx Verified: {item.rxFileName}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  closeBag();
                  openRxModal(product.id, false);
                }}
                className="flex w-full items-center justify-between rounded-lg bg-[#FEF3C7] px-2.5 py-1.5 text-[11px] font-medium text-[#B45309] transition-opacity hover:opacity-90"
              >
                <span className="inline-flex items-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Attach Prescription
                </span>
                <span className="underline">Upload</span>
              </button>
            )}
          </div>
        )}

        {/* Auto-Refill Toggle & Quantity */}
        <div className="mt-3.5 flex items-center justify-between border-t border-[#E4E8E7] pt-3">
          <button
            type="button"
            onClick={() => toggleItemAutoRefill(item.key)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              item.autoRefill
                ? 'border-[#0B6E63]/30 bg-[#0B6E63]/10 text-[#0B6E63]'
                : 'border-[#E4E8E7] bg-[#F8F9F8] text-[#5A686E]'
            }`}
          >
            <RefreshCw className="h-3 w-3" strokeWidth={1.5} />
            Auto-Refill (-15%)
          </button>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border border-[#E4E8E7] bg-[#F8F9F8]">
              <button
                type="button"
                onClick={() => updateItemQuantity(item.key, -1)}
                aria-label="Decrease quantity"
                className="p-1.5 text-[#5A686E] hover:text-[#0E171A]"
              >
                <Minus className="h-3 w-3" strokeWidth={1.5} />
              </button>
              <span className="w-5 text-center font-mono text-xs font-medium text-[#0E171A]">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => updateItemQuantity(item.key, 1)}
                aria-label="Increase quantity"
                className="p-1.5 text-[#5A686E] hover:text-[#0E171A]"
              >
                <Plus className="h-3 w-3" strokeWidth={1.5} />
              </button>
            </div>
            <span className="font-mono text-xs font-semibold text-[#0E171A]">
              ${(effective * item.quantity).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <AnimatePresence>
        {isBagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#0E171A]/30 backdrop-blur-xs"
            onClick={closeBag}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 330 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col border-l border-[#E4E8E7] bg-[#F8F9F8] shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#E4E8E7] bg-white px-6 py-4">
                <div>
                  <h2 className="font-serif text-xl text-[#0E171A]">
                    Pharmacy Bag
                  </h2>
                  <p className="font-mono text-[10px] text-[#5A686E]">
                    {bag.reduce((a, b) => a + b.quantity, 0)} ITEMS • COLD-CHAIN READY
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeBag}
                  aria-label="Close pharmacy bag"
                  className="rounded-lg border border-[#E4E8E7] p-1.5 text-[#5A686E] hover:bg-[#F8F9F8] hover:text-[#0E171A]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Dynamic Free Cold-Chain Express Shipping Progress */}
              <div className="border-b border-[#E4E8E7] bg-white px-6 py-3.5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0E171A]">
                    <Snowflake
                      className="h-3.5 w-3.5 text-[#0B6E63]"
                      strokeWidth={1.5}
                    />
                    {remaining === 0
                      ? 'Free Cold-Chain Express Unlocked'
                      : `$${remaining.toFixed(2)} away from Free Cold-Chain Express`}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#0B6E63]">
                    {progressPct}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F1F4F3]">
                  <div
                    className="h-full rounded-full bg-[#0B6E63] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Bag Items Grouped Cleanly by Rx vs OTC */}
              <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
                {bag.length === 0 ? (
                  <div className="py-16 text-center">
                    <p className="font-serif text-xl text-[#0E171A]">
                      Your pharmacy bag is empty
                    </p>
                    <p className="mt-1 text-xs text-[#5A686E]">
                      Explore OTC essentials or attach a prescription to begin.
                    </p>
                  </div>
                ) : (
                  <>
                    {rxItems.length > 0 && (
                      <div className="space-y-2.5">
                        <p className="font-mono text-[10px] font-semibold tracking-wider text-[#B45309] uppercase">
                          Prescription Items ({rxItems.length})
                        </p>
                        {rxItems.map(renderBagItem)}
                      </div>
                    )}

                    {otcItems.length > 0 && (
                      <div className="space-y-2.5">
                        <p className="font-mono text-[10px] font-semibold tracking-wider text-[#047857] uppercase">
                          OTC &amp; Wellness ({otcItems.length})
                        </p>
                        {otcItems.map(renderBagItem)}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Footer */}
              {bag.length > 0 && (
                <div className="border-t border-[#E4E8E7] bg-white px-6 py-5">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#5A686E]">
                      <span>Subtotal</span>
                      <span className="font-mono text-[#0E171A]">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#5A686E]">
                      <span>Cold-Chain Express</span>
                      <span className="font-mono text-[#047857]">
                        {remaining === 0 ? 'FREE' : '$6.50'}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#E4E8E7] pt-2 text-sm font-semibold text-[#0E171A]">
                      <span>Estimated Total</span>
                      <span className="font-mono">
                        ${(subtotal + (remaining === 0 ? 0 : 6.5)).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {missingRx && (
                    <p className="mt-3 rounded-lg bg-[#FEF3C7] px-3 py-2 text-[11px] text-[#B45309]">
                      Attach a prescription to Rx items before finalizing dispatch.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setOrderPlaced(false);
                      openCheckout();
                    }}
                    className="mt-4 w-full rounded-full bg-[#0B6E63] py-3 text-xs font-medium text-white transition-colors hover:bg-[#08544B]"
                  >
                    Proceed to Clinical Checkout
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout Preview Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E171A]/35 p-4 backdrop-blur-xs"
            onClick={closeCheckout}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E4E8E7] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E4E8E7] px-6 py-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-[#0B6E63] uppercase">
                    HIPAA-Encrypted Checkout
                  </span>
                  <h3 className="font-serif text-xl text-[#0E171A]">
                    Select Healthcare Payment
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeCheckout}
                  className="rounded-lg border border-[#E4E8E7] p-1.5 text-[#5A686E] hover:text-[#0E171A]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {orderPlaced ? (
                <div className="p-8 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFDF5] text-[#047857]">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-2xl text-[#0E171A]">
                    Dispensary Order Confirmed
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A686E]">
                    Your cold-chain package and serialized batch dossier are queued for dispatch. Reference:{' '}
                    <span className="font-mono font-semibold text-[#0E171A]">
                      AETH-2026-8841
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      clearBag();
                      closeCheckout();
                    }}
                    className="mt-6 rounded-full bg-[#0B6E63] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#08544B]"
                  >
                    Return to Storefront
                  </button>
                </div>
              ) : (
                <div className="space-y-4 p-6">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        id: 'hsa',
                        label: 'HSA / FSA Card',
                        sub: 'Pre-tax eligible',
                        icon: HeartPulse,
                      },
                      {
                        id: 'insurance',
                        label: 'Insurance Co-Pay',
                        sub: 'Direct PBM claim',
                        icon: ShieldCheck,
                      },
                      {
                        id: 'upi',
                        label: 'Instant UPI / SEPA',
                        sub: 'Zero-fee transfer',
                        icon: Snowflake,
                      },
                      {
                        id: 'card',
                        label: 'Credit / Debit',
                        sub: 'Visa • Mastercard',
                        icon: CreditCard,
                      },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      const active = paymentMethod === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setPaymentMethod(
                              opt.id as 'hsa' | 'insurance' | 'card' | 'upi'
                            )
                          }
                          className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                            active
                              ? 'border-[#0B6E63] bg-[#F8F9F8] ring-1 ring-[#0B6E63]'
                              : 'border-[#E4E8E7] bg-white hover:bg-[#F8F9F8]'
                          }`}
                        >
                          <Icon
                            className={`mb-2 h-4 w-4 ${
                              active ? 'text-[#0B6E63]' : 'text-[#5A686E]'
                            }`}
                            strokeWidth={1.5}
                          />
                          <span className="text-xs font-semibold text-[#0E171A]">
                            {opt.label}
                          </span>
                          <span className="font-mono text-[10px] text-[#5A686E]">
                            {opt.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-xl border border-[#E4E8E7] bg-[#F8F9F8] p-3.5 font-mono text-xs">
                    <div className="flex justify-between text-[#5A686E]">
                      <span>Clinical Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="mt-1 flex justify-between text-[#5A686E]">
                      <span>Cold-Chain Courier</span>
                      <span>{remaining === 0 ? '$0.00' : '$6.50'}</span>
                    </div>
                    <div className="mt-2 flex justify-between border-t border-[#E4E8E7] pt-2 font-semibold text-[#0E171A]">
                      <span>Total Due</span>
                      <span>
                        ${(subtotal + (remaining === 0 ? 0 : 6.5)).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOrderPlaced(true)}
                    className="w-full rounded-full bg-[#0B6E63] py-3 text-xs font-medium text-white transition-colors hover:bg-[#08544B]"
                  >
                    Authorize Clinical Dispatch
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
