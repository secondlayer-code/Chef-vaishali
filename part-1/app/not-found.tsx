import Link from 'next/link';
export default function NotFound() { return <main className="wrap grid min-h-screen content-center justify-items-start gap-6"><h1 className="text-6xl text-oxblood">This page is not here</h1><p className="text-lg">The cake may have been taken off the menu.</p><Link href="/menu" className="btn btn-main">Explore menu</Link></main>; }
