'use client';
import { setProductFlag } from '@/app/admin/actions';
import type { Product } from '@/lib/types';
import { Toggle } from './ui';
export function ProductToggles({ p }: { p: Product }) {
  return <><Toggle label="Available" on={p.is_available} save={(v) => setProductFlag(p.id, 'is_available', v)} /><Toggle label="Sold out" on={p.is_sold_out} save={(v) => setProductFlag(p.id, 'is_sold_out', v)} /><Toggle label="Best seller" on={p.is_featured} save={(v) => setProductFlag(p.id, 'is_featured', v)} /></>;
}
