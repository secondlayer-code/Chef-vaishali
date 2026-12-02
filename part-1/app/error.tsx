'use client';
export default function Err({ reset }: { error: Error; reset: () => void }) { return <main className="wrap grid min-h-[70vh] content-center justify-items-start gap-6"><h1 className="text-5xl text-oxblood">This page did not load</h1><p className="text-lg">Check your connection, then try again.</p><button className="btn btn-main" onClick={reset}>Try again</button></main>; }
