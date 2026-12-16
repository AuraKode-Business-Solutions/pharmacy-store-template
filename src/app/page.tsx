import React from 'react';
import { HeroEditorial } from '@/components/pharmacy/HeroEditorial';
import { HealthGoalsBento } from '@/components/pharmacy/HealthGoalsBento';
import { CatalogSection } from '@/components/pharmacy/CatalogSection';
import { TrustComplianceStrip } from '@/components/pharmacy/TrustComplianceStrip';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F8F9F8]">
      <HeroEditorial />
      <HealthGoalsBento />
      <CatalogSection />
      <TrustComplianceStrip />
    </main>
  );
}
