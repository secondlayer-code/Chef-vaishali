'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clip } from './Clip';

type Slide = { tab: string; word: string; text: string; href: string; cta: string; img: string; video?: string; alt: string; pos?: string };
export const SLIDES: Slide[] = [
  { tab: 'The chef', word: 'Chef Vaishali Rana', text: 'Eggless cakes, made by hand in Patiala', href: '/menu', cta: 'See the menu', img: '/videos/chef-film.webp', video: '/videos/chef-film.mp4', alt: 'Chef Vaishali Rana stacking a tiered cake with blue roses' },
  { tab: 'Weddings', word: 'Weddings', text: 'A red gown, sculpted down two white tiers', href: '/menu/royal-gown-wedding-cake', cta: 'See this cake', img: '/photos/royal-gown.webp', alt: 'White wedding cake with a red gown sculpted down the front' },
  { tab: 'Engagements', word: 'Engagements', text: 'Blue roses, gold initials and tiny lights', href: '/custom-cakes?like=Blue%20rose%20engagement%20cake', cta: 'Ask for one like this', img: '/videos/blue-rose.webp', video: '/videos/blue-rose.mp4', alt: 'Two-tier cake with blue roses and lights between the tiers' },
  { tab: 'Birthdays', word: 'Birthdays', text: 'Their favourite character, with their name', href: '/menu/character-birthday-cake', cta: 'See this cake', img: '/videos/minnie.webp', video: '/videos/minnie.mp4', alt: 'Minnie birthday cake on a walnut stand' },
  { tab: 'Flowers', word: 'Flowers', text: 'One ivory flower wrapped around the cake', href: '/menu/ivory-bloom-cake', cta: 'See this cake', img: '/videos/ivory-bloom.webp', video: '/videos/ivory-bloom.mp4', alt: 'White cake with a large ivory flower and gold candles' },
  { tab: 'Hampers', word: 'Hampers', text: 'Return gifts, packed by hand', href: '/menu/favour-hamper', cta: 'See this hamper', img: '/photos/favour-hampers.webp', video: '/videos/hamper.mp4', alt: 'Basket with sweets, jars and a blue ribbon' },
];
/** Phone: one cake per screen, swipe sideways. Computer: all cakes side by side, the chosen one opens wide. */
export function Showcase() {
  const [i, setI] = useState(0); const [wide, setWide] = useState(false); const rail = useRef<HTMLDivElement>(null); const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => { const m = matchMedia('(min-width: 900px)'); const f = () => setWide(m.matches); f(); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  useEffect(() => { const t = tabs.current?.children[i] as HTMLElement | undefined; if (t && tabs.current) tabs.current.scrollTo({ left: t.offsetLeft - tabs.current.clientWidth / 2 + t.clientWidth / 2, behavior: 'smooth' }); }, [i]);
  const go = (n: number) => { setI(n); if (!wide) rail.current?.scrollTo({ left: n * rail.current.clientWidth, behavior: 'instant' }); };
  return (
    <section className="show" aria-label="Cakes by occasion">
      <div ref={rail} className="show-rail" onScroll={(e) => { if (!wide) { const n = Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth); if (n !== i) setI(n); } }}>
        {SLIDES.map((s, n) => {
          const on = n === i; const Tag = n === 0 ? 'h1' : 'h2';
          return (
            <article key={s.tab} className="show-slide" data-on={on || undefined} onPointerEnter={(e) => { if (wide && e.pointerType !== 'touch') setI(n); }} onFocus={() => { if (wide) setI(n); }} onClick={() => { if (wide) setI(n); }}>
              {s.video ? <Clip src={s.video} poster={s.img} alt={s.alt} sizes="(max-width: 900px) 100vw, 45vw" active={wide || on} eager={n === 0} /> : <Image src={s.img} alt={s.alt} fill sizes="(max-width: 900px) 100vw, 45vw" loading="eager" className="show-still object-cover" />}
              <div className="show-text">
                <Tag className={n === 0 ? 'script show-name' : 'script'}>{n === 0 && <span className="sr-only">The Street Bakery, cakes by </span>}{s.word}</Tag>
                <div className="show-more"><p>{s.text}</p><Link href={s.href} className="btn btn-light">{s.cta}</Link></div>
              </div>
            </article>
          );
        })}
      </div>
      <div ref={tabs} className="show-tabs" role="group" aria-label="Choose an occasion">{SLIDES.map((s, n) => <button key={s.tab} type="button" aria-pressed={n === i} onClick={() => go(n)}>{s.tab}</button>)}</div>
    </section>
  );
}
