import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { noraSystemPrompt } from '@/lib/ai/prompts';
export async function POST(req: Request){ try{ const {message}=await req.json(); if(!process.env.OPENAI_API_KEY) return NextResponse.json({reply:'Nora is ready. Add OPENAI_API_KEY to enable live AI responses. For now: focus on protein, hydration, movement, and one small win today.'}); const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY}); const completion=await client.chat.completions.create({model:'gpt-4o-mini',messages:[{role:'system',content:noraSystemPrompt},{role:'user',content:message}],temperature:.5}); return NextResponse.json({reply:completion.choices[0]?.message?.content}); }catch(e:any){return NextResponse.json({error:e.message},{status:500})}}
