import Link from 'next/link';
export function Nav() {
  return <header className="sticky top-0 z-20 border-b border-white/60 bg-cream/90 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
      <Link href="/" className="text-xl font-bold text-navy">NoMore360</Link>
      <nav className="hidden gap-6 text-sm font-medium text-slate-700 md:flex">
        <Link href="/#features">Features</Link><Link href="/pricing">Pricing</Link><Link href="/assessment">Lifestyle Score</Link><Link href="/login">Login</Link>
      </nav>
      <Link href="/assessment" className="rounded-full bg-teal px-5 py-2 text-sm font-semibold text-white shadow-soft">Start Free</Link>
    </div>
  </header>
}
