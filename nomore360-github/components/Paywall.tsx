import Link from 'next/link';
export function Paywall({ feature='this premium feature' }: { feature?: string }) {
  return <div className="rounded-3xl border border-gold/30 bg-gold/10 p-6">
    <p className="font-semibold text-navy">Unlock {feature}</p>
    <p className="mt-2 text-sm text-slate-700">Get unlimited AI coaching, weekly check-ins, advanced progress tracking and premium nutrition resources.</p>
    <Link href="/pricing" className="mt-4 inline-flex rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white">Upgrade to Premium</Link>
  </div>
}
