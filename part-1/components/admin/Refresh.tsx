'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
/** Brings in new orders every 30 seconds while the owner is looking. */
export function Refresh() {
  const r = useRouter();
  useEffect(() => { const t = setInterval(() => { if (!document.hidden && !document.querySelector('main form')) r.refresh(); }, 30000); return () => clearInterval(t); }, [r]);
  return null;
}
