'use client';

import { create } from 'zustand';
import {
  PHARMACY_CATALOG,
  PharmacyProduct,
  ProductCategory,
} from '@/data/pharmacyCatalog';

export interface BagItem {
  key: string;
  productId: string;
  dosage: string;
  packLabel: string;
  unitPrice: number;
  quantity: number;
  autoRefill: boolean;
  isRx: boolean;
  rxAttached: boolean;
  rxFileName?: string;
}

export type RxVerificationStep = 0 | 1 | 2 | 3;

export interface UploadedRxRecord {
  id: string;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  verificationStep: RxVerificationStep;
  detectedItems: string[];
  pharmacistName: string;
  linkedProductId?: string | null;
}

export type CategoryFilter = 'All' | ProductCategory;
export type RxFilterMode = 'ALL' | 'OTC' | 'RX';
export type SortMode = 'recommended' | 'price-asc' | 'price-desc' | 'purity';

interface PharmacyState {
  // Filters & Saved Bookmarks
  activeCategory: CategoryFilter;
  rxFilter: RxFilterMode;
  sortBy: SortMode;
  onlyDiagnostics: boolean;
  savedIds: string[];

  // Modals & Drawers
  isBagOpen: boolean;
  isRxModalOpen: boolean;
  isSearchOpen: boolean;
  isCheckoutOpen: boolean;
  rxTargetProductId: string | null;

  // Rx Upload & Pharmacist Verification
  uploadedRx: UploadedRxRecord | null;
  pharmacistCallback: boolean;
  callbackPhone: string;

  // Pharmacy Bag
  bag: BagItem[];

  // Filter Actions
  setActiveCategory: (category: CategoryFilter) => void;
  setRxFilter: (mode: RxFilterMode) => void;
  setSortBy: (sort: SortMode) => void;
  setOnlyDiagnostics: (val: boolean) => void;
  toggleSaved: (productId: string) => void;

  // Modal / Drawer Actions
  openBag: () => void;
  closeBag: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;

  openRxModal: (productId?: string | null, openConsult?: boolean) => void;
  closeRxModal: () => void;
  setUploadedRx: (record: UploadedRxRecord | null) => void;
  advanceRxVerificationStep: (step: RxVerificationStep) => void;
  setPharmacistCallback: (enabled: boolean) => void;
  setCallbackPhone: (phone: string) => void;

  // Bag Actions
  addToBag: (params: {
    product: PharmacyProduct;
    dosage?: string;
    packIndex?: number;
    quantity?: number;
    autoRefill?: boolean;
    rxFileName?: string;
  }) => void;
  updateItemQuantity: (key: string, delta: number) => void;
  toggleItemAutoRefill: (key: string) => void;
  attachRxToBagItems: (fileName: string, targetProductId?: string | null) => void;
  removeBagItem: (key: string) => void;
  clearBag: () => void;
}

const DEFAULT_BAG_PRODUCT = PHARMACY_CATALOG[0];
const DEFAULT_PACK =
  DEFAULT_BAG_PRODUCT.packSizes[DEFAULT_BAG_PRODUCT.defaultPackIndex];

export const FREE_COLD_CHAIN_THRESHOLD = 75;

export const usePharmacyStore = create<PharmacyState>((set, get) => ({
  activeCategory: 'All',
  rxFilter: 'ALL',
  sortBy: 'recommended',
  onlyDiagnostics: false,
  savedIds: ['med-01'],

  isBagOpen: false,
  isRxModalOpen: false,
  isSearchOpen: false,
  isCheckoutOpen: false,
  rxTargetProductId: null,

  uploadedRx: null,
  pharmacistCallback: false,
  callbackPhone: '',

  bag: [
    {
      key: `${DEFAULT_BAG_PRODUCT.id}-${DEFAULT_BAG_PRODUCT.defaultDosage}-${DEFAULT_PACK.label}`,
      productId: DEFAULT_BAG_PRODUCT.id,
      dosage: DEFAULT_BAG_PRODUCT.defaultDosage,
      packLabel: DEFAULT_PACK.label,
      unitPrice: Number(
        (DEFAULT_BAG_PRODUCT.price * DEFAULT_PACK.multiplier).toFixed(2)
      ),
      quantity: 1,
      autoRefill: true,
      isRx: DEFAULT_BAG_PRODUCT.isRx,
      rxAttached: false,
    },
  ],

  setActiveCategory: (category) =>
    set({ activeCategory: category, onlyDiagnostics: false }),
  setRxFilter: (mode) => set({ rxFilter: mode }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setOnlyDiagnostics: (val) =>
    set({ onlyDiagnostics: val, activeCategory: 'All', rxFilter: 'ALL' }),

  toggleSaved: (productId) =>
    set((state) => ({
      savedIds: state.savedIds.includes(productId)
        ? state.savedIds.filter((id) => id !== productId)
        : [...state.savedIds, productId],
    })),

  openBag: () => set({ isBagOpen: true }),
  closeBag: () => set({ isBagOpen: false }),
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  openCheckout: () => set({ isCheckoutOpen: true, isBagOpen: false }),
  closeCheckout: () => set({ isCheckoutOpen: false }),

  openRxModal: (productId = null, openConsult = false) =>
    set({
      isRxModalOpen: true,
      rxTargetProductId: productId,
      pharmacistCallback: openConsult,
    }),
  closeRxModal: () => set({ isRxModalOpen: false }),

  setUploadedRx: (record) => set({ uploadedRx: record }),
  advanceRxVerificationStep: (step) =>
    set((state) =>
      state.uploadedRx
        ? { uploadedRx: { ...state.uploadedRx, verificationStep: step } }
        : state
    ),
  setPharmacistCallback: (enabled) => set({ pharmacistCallback: enabled }),
  setCallbackPhone: (phone) => set({ callbackPhone: phone }),

  addToBag: ({
    product,
    dosage = product.defaultDosage,
    packIndex = product.defaultPackIndex,
    quantity = 1,
    autoRefill = false,
    rxFileName,
  }) => {
    const pack = product.packSizes[packIndex] ?? product.packSizes[0];
    const unitPrice = Number((product.price * pack.multiplier).toFixed(2));
    const key = `${product.id}-${dosage}-${pack.label}`;
    const existingRx = get().uploadedRx;
    const effectiveRxName = rxFileName ?? existingRx?.fileName;

    set((state) => {
      const existing = state.bag.find((item) => item.key === key);
      if (existing) {
        return {
          bag: state.bag.map((item) =>
            item.key === key
              ? {
                  ...item,
                  quantity: item.quantity + quantity,
                  autoRefill: autoRefill || item.autoRefill,
                  rxAttached: item.isRx
                    ? Boolean(effectiveRxName || item.rxAttached)
                    : false,
                  rxFileName: effectiveRxName ?? item.rxFileName,
                }
              : item
          ),
          isBagOpen: true,
        };
      }

      return {
        bag: [
          ...state.bag,
          {
            key,
            productId: product.id,
            dosage,
            packLabel: pack.label,
            unitPrice,
            quantity,
            autoRefill,
            isRx: product.isRx,
            rxAttached: product.isRx ? Boolean(effectiveRxName) : false,
            rxFileName: product.isRx ? effectiveRxName : undefined,
          },
        ],
        isBagOpen: true,
      };
    });
  },

  updateItemQuantity: (key, delta) =>
    set((state) => ({
      bag: state.bag
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0),
    })),

  toggleItemAutoRefill: (key) =>
    set((state) => ({
      bag: state.bag.map((item) =>
        item.key === key ? { ...item, autoRefill: !item.autoRefill } : item
      ),
    })),

  attachRxToBagItems: (fileName, targetProductId) =>
    set((state) => {
      let updated = state.bag.map((item) => {
        if (!item.isRx) return item;
        if (!targetProductId || item.productId === targetProductId) {
          return { ...item, rxAttached: true, rxFileName: fileName };
        }
        return item;
      });

      if (
        targetProductId &&
        !updated.some((i) => i.productId === targetProductId)
      ) {
        const product = PHARMACY_CATALOG.find((p) => p.id === targetProductId);
        if (product) {
          const pack =
            product.packSizes[product.defaultPackIndex] ?? product.packSizes[0];
          const unitPrice = Number((product.price * pack.multiplier).toFixed(2));
          updated = [
            ...updated,
            {
              key: `${product.id}-${product.defaultDosage}-${pack.label}`,
              productId: product.id,
              dosage: product.defaultDosage,
              packLabel: pack.label,
              unitPrice,
              quantity: 1,
              autoRefill: false,
              isRx: product.isRx,
              rxAttached: true,
              rxFileName: fileName,
            },
          ];
        }
      }

      return { bag: updated };
    }),

  removeBagItem: (key) =>
    set((state) => ({
      bag: state.bag.filter((item) => item.key !== key),
    })),

  clearBag: () => set({ bag: [] }),
}));
