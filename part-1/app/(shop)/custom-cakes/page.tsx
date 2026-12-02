import type { Metadata } from 'next';
import Image from 'next/image';
import { EnquiryForm } from '@/components/EnquiryForm';
export const metadata: Metadata = { title: 'Custom cakes for weddings and birthdays', description: 'Send a photo and your date to get a price for a custom eggless cake in Patiala or Chandigarh.', alternates: { canonical: '/custom-cakes' } };
export default function Custom() {
  return (
    <div className="wrap grid gap-4 pb-10 pt-5 md:grid-cols-[5fr_6fr] md:gap-20 md:py-20">
      <div className="md:sticky md:top-24 md:self-start"><h1 className="script mb-2 text-[clamp(52px,7vw,96px)] text-oxblood">Your cake</h1><p className="mb-4 max-w-[46ch] md:text-lg text-cocoa">Fill this in and the chef will contact you with ideas and a price. Nothing is booked until you both agree.</p>
        <div className="relative hidden aspect-[4/5] overflow-hidden rounded md:block"><Image src="/photos/first-birthday.webp" alt="First birthday cake with a teddy and party hat" fill sizes="480px" className="object-cover" /></div></div>
      <EnquiryForm />
    </div>
  );
}
