import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '@/lib/stripe';
import { createAdminClient } from '@/lib/supabase/server';
export async function POST(req:Request){ const body=await req.text(); const sig=(await headers()).get('stripe-signature')!; let event; try{ event=stripe.webhooks.constructEvent(body,sig,process.env.STRIPE_WEBHOOK_SECRET!); }catch(e:any){ return new NextResponse(`Webhook Error: ${e.message}`,{status:400}); } const supabase=createAdminClient(); if(event.type==='checkout.session.completed'){ const s:any=event.data.object; await supabase.from('purchases').insert({stripe_checkout_session_id:s.id,stripe_customer_id:s.customer,product_name:s.mode==='subscription'?'NoMore360 Premium':'Coaching Program',amount:s.amount_total? s.amount_total/100:null,status:'paid'}); } return NextResponse.json({received:true}); }
