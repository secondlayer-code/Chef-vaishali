'use client';
import { setEnquiryStatus } from '@/app/admin/actions';
import { niceDate, waPhone } from '@/lib/format';
import { waLink } from '@/lib/whatsapp';
import type { Enquiry } from '@/lib/types';
import { useSave } from './ui';
export function EnquiryCard({ e, photo }: { e: Enquiry; photo: string }) {
  const { run, busy, note } = useSave();
  return (
    <li className="grid content-start gap-4 rounded bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-2xl">{e.customer_name}</h2><p className="text-cocoa">Needed on <strong className="text-walnut">{niceDate(e.needed_date)}</strong></p></div>
        <select aria-label={`Status of enquiry from ${e.customer_name}`} className={`min-h-11 rounded-full px-4 font-semibold ${e.status === 'new' ? 'bg-[#FFE9B8]' : 'bg-[#E6E2E0]'}`} value={e.status} disabled={busy} onChange={(x) => { const v = x.target.value as Enquiry['status']; run(() => setEnquiryStatus(e.id, v)); }}><option value="new">New</option><option value="replied">Replied</option><option value="closed">Closed</option></select></div>
      <p>{e.cake_type}, {e.flavour}, {e.size}</p>{e.details && <p className="whitespace-pre-wrap break-words">{e.details}</p>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {photo && <a href={photo} target="_blank" rel="noopener"><img src={photo} alt={`Reference photo from ${e.customer_name}`} className="max-h-64 rounded" loading="lazy" /></a>}
      <div className="flex flex-wrap items-center gap-3"><a className="btn btn-line !min-h-11" href={`tel:${e.phone}`}>Call {e.phone}</a><a className="btn btn-main !min-h-11" target="_blank" rel="noopener" href={waLink(waPhone(e.phone), `Hi ${e.customer_name}, this is The Street Bakery about your ${e.cake_type.toLowerCase()} enquiry.`)}>WhatsApp</a>{note}</div>
    </li>
  );
}
