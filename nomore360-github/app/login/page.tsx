'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Nav } from '@/components/Nav';
export default function Login(){ const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); async function go(){ const supabase=createClient(); const {error}=await supabase.auth.signInWithPassword({email,password}); if(error) alert(error.message); else location.href='/dashboard'; } return <><Nav/><main className="mx-auto max-w-md px-6 py-16"><div className="rounded-3xl bg-white p-7 shadow-soft"><h1 className="text-3xl font-black text-navy">Welcome back</h1><input className="mt-6" placeholder="Email" onChange={e=>setEmail(e.target.value)}/><input className="mt-3" type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)}/><button onClick={go} className="mt-5 w-full rounded-full bg-teal px-5 py-3 font-bold text-white">Login</button></div></main></>}
