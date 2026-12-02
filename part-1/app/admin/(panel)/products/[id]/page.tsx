import { notFound } from 'next/navigation';
import { ProductForm } from '@/components/admin/ProductForm';
import { requireAdmin } from '@/lib/supabase/server';
import type { Product } from '@/lib/types';
export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { db } = await requireAdmin(); const { id } = await params;
  if (id === 'new') return <ProductForm p={null} />;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const { data } = await db.from('products').select('*').eq('id', id).maybeSingle(); if (!data) notFound();
  return <ProductForm p={data as Product} />;
}
