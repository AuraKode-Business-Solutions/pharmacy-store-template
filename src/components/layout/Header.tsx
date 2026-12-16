'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FileUp, Search, ShoppingBag } from 'lucide-react';
import { usePharmacyStore } from '@/store/usePharmacyStore';

export function Header() {
  const {
    bag,
    openBag,
    openRxModal,
    openSearch,
    uploadedRx,
    setActiveCategory,
    setRxFilter,
  } = usePharmacyStore();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openSearch]);

  const totalCount = mounted
    ? bag.reduce((acc, item) => acc + item.quantity, 0)
    : 0;

  const navigateToCatalog = (
    cat: 'All' | 'Rx Prescription' | 'OTC Essentials' | 'Supplements' | 'Derma Care',
    rxMode: 'ALL' | 'OTC' | 'RX' = 'ALL'
  ) => {
    setActiveCategory(cat);
    setRxFilter(rxMode);
    if (pathname !== '/') {
      router.push('/#catalog');
    } else {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E4E8E7] bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#0E171A] focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E8E7] bg-[#F1F4F3] text-[#0B6E63]">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-xl tracking-tight text-[#0E171A]">
              Aether
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.16em] text-[#5A686E] uppercase sm:inline">
              Apothecary
            </span>
          </div>
        </Link>

        {/* 4 Focused Navigation Links */}
        <nav
          aria-label="Primary pharmacy navigation"
          className="hidden items-center gap-7 md:flex"
        >
          <button
            type="button"
            onClick={() => navigateToCatalog('All', 'ALL')}
            className="text-xs font-medium tracking-tight text-[#5A686E] transition-colors hover:text-[#0E171A]"
          >
            Medicines
          </button>
          <button
            type="button"
            onClick={() => navigateToCatalog('Supplements', 'OTC')}
            className="text-xs font-medium tracking-tight text-[#5A686E] transition-colors hover:text-[#0E171A]"
          >
            Wellness
          </button>
          <button
            type="button"
            onClick={() => navigateToCatalog('Rx Prescription', 'RX')}
            className="text-xs font-medium tracking-tight text-[#5A686E] transition-colors hover:text-[#0E171A]"
          >
            Chronic Care
          </button>
          <button
            type="button"
            onClick={() => openRxModal(null, true)}
            className="text-xs font-medium tracking-tight text-[#5A686E] transition-colors hover:text-[#0B6E63]"
          >
            Pharmacist
          </button>
        </nav>

        {/* Command Trigger + Upload Rx Pill + Bag */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Open command search"
            className="inline-flex items-center gap-2 rounded-full border border-[#E4E8E7] bg-[#F8F9F8] px-3 py-1.5 text-xs text-[#5A686E] transition-colors hover:border-[#0B6E63]/40 hover:bg-white hover:text-[#0E171A]"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="hidden lg:inline">Search</span>
            <kbd className="rounded border border-[#E4E8E7] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#5A686E]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => openRxModal(null, false)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0B6E63] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#08544B] sm:px-4"
          >
            <FileUp className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{uploadedRx ? 'Rx Verified' : 'Upload Rx'}</span>
          </button>

          <button
            type="button"
            onClick={openBag}
            aria-label="Open pharmacy bag"
            className="relative inline-flex items-center gap-1.5 rounded-full border border-[#E4E8E7] bg-white px-3 py-1.5 text-xs font-medium text-[#0E171A] transition-colors hover:bg-[#F1F4F3]"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="font-mono text-[11px]">{totalCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
