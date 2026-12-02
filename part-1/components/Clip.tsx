'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/** A silent looping video. It loads and plays only while on screen, and shows its still picture to anyone saving data or motion. */
export function Clip({ src, poster, alt, sizes, active = true, eager, className = '' }: { src: string; poster: string; alt: string; sizes: string; active?: boolean; eager?: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null); const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false); const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const slow = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (slow || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting && e.intersectionRatio > 0.35), { threshold: [0, 0.36] });
    io.observe(box.current!); return () => io.disconnect();
  }, []);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    if (seen && active) { if (!v.src) v.src = src; v.play().catch(() => {}); } else v.pause();
  }, [seen, active, src]);
  return (
    <div ref={box} className={`absolute inset-0 overflow-hidden ${className}`}>
      <Image src={poster} alt={alt} fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} className="object-cover" />
      <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={() => setPlaying(true)} className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${playing ? '' : 'opacity-0'}`} />
    </div>
  );
}
