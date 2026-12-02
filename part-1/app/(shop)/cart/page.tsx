import type { Metadata } from 'next';
import { Checkout } from '@/components/Checkout';
import { getProducts, getSettings } from '@/lib/data';
export const metadata: Metadata = { title: 'Your cart', robots: { index: false } };
export default async function CartPage() { const [p, s] = await Promise.all([getProducts(), getSettings()]); return <Checkout products={p} settings={s} />; }
