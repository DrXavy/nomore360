'use client';
import { Nav } from '@/components/Nav';
const plans = [
 {name:'Free Lifestyle Score', price:'$0', key:'free', features:['Lifestyle Score','Basic daily checklist','3 AI messages/week','3 starter resources']},
 {name:'NoMore360 Premium', price:'$49/mo', key:'premium', popular:true, features:['Unlimited Nora AI Coach','Weekly check-ins','Advanced tracking','Premium resources','Support messaging']},
 {name:'Starter Coaching', price:'$399', key:'starter', features:['Initial consult','Custom meal plan','Weekly check-in','One adjustment']},
 {name:'Core Coaching', price:'$597', key:'core', features:['Everything in Starter','Weekly 1:1 or voice notes','Text/email support','Mindfulness coaching']},
 {name:'VIP Transformation', price:'$997', key:'vip', features:['Everything in Core','Fitness plan','GLP-1 tracking support','Unlimited chat','Bonus follow-up week']}
];
async function checkout(plan:string){ if(plan==='free'){location.href='/signup';return} const r=await fetch('/api/stripe/checkout',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({plan})}); const d=await r.json(); if(d.url) location.href=d.url; else alert(d.error||'Checkout unavailable'); }
export default function Pricing(){return <><Nav/><main className="mx-auto max-w-7xl px-6 py-14"><h1 className="text-4xl font-black text-navy">Simple plans for long-term lifestyle change</h1><div className="mt-8 grid gap-5 md:grid-cols-3">{plans.map(p=><div key={p.key} className="rounded-3xl bg-white p-6 shadow-soft"><div className="flex items-center justify-between"><h2 className="text-xl font-bold text-navy">{p.name}</h2>{p.popular&&<span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-navy">Most Popular</span>}</div><p className="mt-4 text-4xl font-black text-navy">{p.price}</p><ul className="mt-5 space-y-2 text-sm text-slate-700">{p.features.map(f=><li key={f}>✓ {f}</li>)}</ul><button onClick={()=>checkout(p.key)} className="mt-6 w-full rounded-full bg-teal px-5 py-3 font-bold text-white">{p.key==='free'?'Start Free':'Choose Plan'}</button></div>)}</div></main></>}
