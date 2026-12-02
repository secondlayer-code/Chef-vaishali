import type { Metadata } from 'next';
import Image from 'next/image';
import { LoginForm } from '@/components/admin/LoginForm';
export const metadata: Metadata = { title: 'Owner login', robots: { index: false } };
export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  const note = e === 'config' ? 'The database is not connected yet. Add the Supabase keys first.' : e === 'denied' ? 'This account cannot open the dashboard.' : '';
  return <main className="grid min-h-screen place-items-center bg-blush p-5"><div className="w-full max-w-sm rounded bg-white p-8"><Image src="/logo.png" alt="The Street Bakery" width={72} height={72} className="rounded-full" /><h1 className="my-6 text-4xl">Owner login</h1><LoginForm note={note} /></div></main>;
}
