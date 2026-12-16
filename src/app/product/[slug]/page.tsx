import React from 'react';
import { notFound } from 'next/navigation';
import { PHARMACY_CATALOG } from '@/data/pharmacyCatalog';
import { ProductDetailClient } from '@/components/pharmacy/ProductDetailClient';

export function generateStaticParams() {
  return PHARMACY_CATALOG.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PHARMACY_CATALOG.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
