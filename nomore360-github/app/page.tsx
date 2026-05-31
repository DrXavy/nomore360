import Link from 'next/link';
import { Nav } from '@/components/Nav';
import { Card } from '@/components/Card';
const features = ['Personalized Lifestyle Score','Nora AI Lifestyle Coach','Daily nutrition and habit plan','Protein and habit tracker','Weekly check-ins','Premium resource library','Coach/admin console'];
export default function Home() {
 return <><Nav/><main>
  <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2">
    <div><p className="mb-4 font-semibold text-teal">Built for adults 40+</p><h1 className="text-5xl font-black leading-tight text-navy md:text-6xl">Weight loss after 40 should not feel like starting over.</h1><p className="mt-6 text-lg text-slate-700">NoMore360 helps you build sustainable nutrition, movement and lifestyle habits with personalized support from Weight No More Solutions. No extreme diets. No shame. Just structure, accountability and a smarter path forward.</p><div className="mt-8 flex flex-wrap gap-3"><Link className="rounded-full bg-teal px-6 py-3 font-bold text-white shadow-soft" href="/assessment">Start My Free Lifestyle Score</Link><Link className="rounded-full border border-navy px-6 py-3 font-bold text-navy" href="/pricing">View Premium Plan</Link></div></div>
    <Card className="bg-gradient-to-br from-white to-sage"><h2 className="text-2xl font-bold text-navy">Your daily focus</h2><ul className="mt-5 space-y-3 text-slate-700"><li>✓ Protein anchor at first meal</li><li>✓ Hydration target</li><li>✓ 10-minute movement option</li><li>✓ Mindset reflection</li><li>✓ Weekly coach-ready check-in</li></ul><p className="mt-6 rounded-2xl bg-white p-4 text-sm">Small wins repeated daily create lasting change.</p></Card>
  </section>
  <section id="features" className="mx-auto max-w-7xl px-6 py-16"><h2 className="text-3xl font-black text-navy">A smarter way to lose weight and keep it off</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{features.map(f=><Card key={f}><h3 className="font-bold text-navy">{f}</h3><p className="mt-2 text-sm text-slate-600">Designed to make nutrition, habits and accountability easier for real life.</p></Card>)}</div></section>
  <section className="mx-auto max-w-5xl px-6 py-16 text-center"><h2 className="text-4xl font-black text-navy">Take the first step toward lasting weight loss.</h2><p className="mt-4 text-slate-700">Start with your free Lifestyle Score today.</p><Link className="mt-7 inline-flex rounded-full bg-teal px-7 py-3 font-bold text-white" href="/assessment">Start Free</Link></section>
 </main><footer className="px-6 py-10 text-center text-sm text-slate-600">© Weight No More Solutions. This app provides educational wellness support and is not emergency medical care.</footer></>
}
