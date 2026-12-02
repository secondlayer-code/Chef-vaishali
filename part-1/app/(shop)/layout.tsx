import { CartProvider } from '@/components/Cart';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { TabBar } from '@/components/TabBar';
import { getSettings } from '@/lib/data';
import { waLink } from '@/lib/whatsapp';

export const revalidate = 300;
export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <CartProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-4">Skip to content</a>
      <Header wa={waLink(s.whatsapp_number, 'Hi! I have a question about a cake.')} notice={s.accepting_orders ? s.notice : 'We are not taking orders right now. Please check back soon.'} />
      <main id="main">{children}</main>
      <Footer settings={s} />
      <TabBar />
    </CartProvider>
  );
}
