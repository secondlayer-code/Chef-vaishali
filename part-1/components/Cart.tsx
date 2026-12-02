'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type CartLine = { key: string; product_id: string; slug: string; name: string; image: string; size: string; flavour: string; egg: 'egg' | 'eggless'; note: string; quantity: number; price: number };
type Ctx = { lines: CartLine[]; count: number; ready: boolean; add: (l: Omit<CartLine, 'key'>) => void; setQty: (key: string, q: number) => void; remove: (key: string) => void; clear: () => void };
const C = createContext<Ctx | null>(null);
const KEY = 'street-bakery-cart-v1';
const lineKey = (l: Omit<CartLine, 'key'>) => [l.product_id, l.size, l.flavour, l.egg, l.note].join('|');

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]); const [ready, setReady] = useState(false);
  useEffect(() => {
    const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(v)) setLines(v); } catch { /* unreadable cart: start empty */ } };
    read(); setReady(true);
    const other = (e: StorageEvent) => { if (e.key === KEY) read(); }; // keep two open tabs in step
    addEventListener('storage', other); return () => removeEventListener('storage', other);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* private mode */ } }, [lines, ready]);
  const add = useCallback((l: Omit<CartLine, 'key'>) => setLines((x) => {
    const key = lineKey(l); const hit = x.find((i) => i.key === key);
    return hit ? x.map((i) => (i.key === key ? { ...i, price: l.price, quantity: Math.min(20, i.quantity + l.quantity) } : i)) : [...x, { ...l, key }];
  }), []);
  const setQty = useCallback((key: string, q: number) => setLines((x) => x.map((i) => (i.key === key ? { ...i, quantity: Math.max(1, Math.min(20, q)) } : i))), []);
  const remove = useCallback((key: string) => setLines((x) => x.filter((i) => i.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);
  const v = useMemo(() => ({ lines, ready, add, setQty, remove, clear, count: lines.reduce((n, l) => n + l.quantity, 0) }), [lines, ready, add, setQty, remove, clear]);
  return <C.Provider value={v}>{children}</C.Provider>;
}
export const useCart = () => { const c = useContext(C); if (!c) throw new Error('CartProvider missing'); return c; };

export function Quantity({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center rounded-full border border-[#C9B4AD] bg-white" role="group" aria-label={label}>
      <button type="button" className="size-11 text-xl disabled:opacity-40" aria-label="One less" disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
      <output className="w-7 text-center font-semibold tabular-nums">{value}</output>
      <button type="button" className="size-11 text-xl disabled:opacity-40" aria-label="One more" disabled={value >= 20} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}
