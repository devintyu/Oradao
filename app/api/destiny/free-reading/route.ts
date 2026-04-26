import { NextRequest } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { calculateBaZi } from '@/lib/bazi/calculator';
import { calculateWesternChart } from '@/lib/western/planets';
import { synthesizeDestinyProfile } from '@/lib/fusion/synthesizer';
import { buildFreeHookPrompt } from '@/lib/prompts/free-hook';

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const resend = new Resend(process.env.RESEND_API_KEY);

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
}

// Rate limit store (in-memory; use Redis/Supabase for production scale)
const ipRequestCounts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequestCounts.get(ip);
  if (!entry || now > entry.resetAt) {
    ipRequestCounts.set(ip, { count: 1, resetAt: now + 24 * 60 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 3) return false;
  entry.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '127.0.0.1';
    if (!checkRateLimit(ip)) {
      return Response.json(
        { error: 'The Oracle requires 24 hours between free readings. Return tomorrow.' },
        { status: 429 },
      );
    }

    const body = await request.json();
    const { name, birthDate, birthTime, birthCity, email, focusArea } = body;

    if (!name || !birthDate || !birthTime || !email) {
      return Response.json({ error: 'Sacred data incomplete. All fields required.' }, { status: 400 });
    }

    // Calculate charts
    const bazi = calculateBaZi(birthDate, birthTime);
    const western = calculateWesternChart(birthDate, birthTime, birthCity ?? 'Unknown');
    const profile = synthesizeDestinyProfile(bazi, western);

    // Build prompt and call Claude
    const prompt = buildFreeHookPrompt(name, bazi, western, profile, focusArea ?? 'General');

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: 'You are the OraDao Oracle. Speak only in the Oracle voice. Never break character.',
      messages: [{ role: 'user', content: prompt }],
    });

    const readingText = message.content[0].type === 'text' ? message.content[0].text : '';

    // Save lead to Supabase
    const supabase = getSupabase();
    const { data: lead } = await supabase
      .from('leads')
      .upsert({
        email,
        name,
        birth_date: birthDate,
        birth_time: birthTime,
        birth_city: birthCity,
        focus_area: focusArea,
        free_reading_text: readingText,
        bazi_chart: bazi,
        western_chart: western,
        destiny_profile: profile,
        ip_address: ip,
        created_at: new Date().toISOString(),
      }, { onConflict: 'email' })
      .select()
      .single();

    // Send welcome email (non-blocking)
    resend.emails.send({
      from: process.env.EMAIL_FROM ?? 'oracle@oradao.com',
      to: email,
      subject: `${name}, the Oracle has spoken — your reading awaits`,
      html: `<div style="background:#07070C;color:#F0E8D4;font-family:Georgia,serif;padding:40px;max-width:600px;margin:0 auto;">
        <h1 style="color:#C49828;font-size:28px;text-align:center;">神諭之道</h1>
        <h2 style="color:#C49828;text-align:center;">OraDao Oracle</h2>
        <p style="font-size:18px;line-height:1.8;">${name},</p>
        <p style="line-height:1.8;">Your free reading has been channeled. Return to <a href="${process.env.NEXT_PUBLIC_APP_URL}" style="color:#C49828;">OraDao</a> to read your Oracle's message.</p>
        <p style="line-height:1.8;">The Oracle sees more — unlock your complete Destiny Intelligence Report for the full revelation.</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/reading/free" style="background:#C49828;color:#07070C;padding:12px 24px;text-decoration:none;display:inline-block;margin:20px 0;font-weight:bold;">Return to the Oracle →</a>
        <p style="color:#666;font-size:12px;margin-top:40px;">For entertainment and personal reflection purposes only. © OraDao</p>
      </div>`,
    }).catch(() => {}); // fire and forget

    // Partial profile preview (locked sections)
    const partialProfile = {
      dayMaster: {
        stem: bazi.dayMaster.stem,
        element: bazi.dayMaster.element,
        strength: bazi.dayMaster.strength,
      },
      wuXingBalance: bazi.wuXingBalance,
      currentDaYun: bazi.currentDaYun,
      sunSign: western.sunSign,
      risingSign: western.risingSign,
    };

    const lockedSections = [
      { id: 'wealth', title: 'Wealth Gate (財門)', preview: 'Your specific wealth pathway and timing...' },
      { id: 'relationship', title: 'Relationship Code (感情密碼)', preview: 'The love pattern written in your Day Branch...' },
      { id: 'career', title: 'Career Blueprint (事業藍圖)', preview: 'Your unique professional destiny...' },
      { id: 'dayun', title: 'Da Yun Timeline (大運時間線)', preview: 'All 8 ten-year fate cycles analyzed...' },
      { id: 'yearly', title: '2025–2027 Intelligence', preview: 'Year-by-year cosmic intelligence...' },
      { id: 'window', title: 'Critical 90-Day Window', preview: 'Your most urgent opportunity window...' },
      { id: 'power', title: 'Power Activation Protocol', preview: 'Your personalized power practices...' },
    ];

    return Response.json({
      reading: readingText,
      partialProfile,
      lockedSections,
      leadId: lead?.id,
    });
  } catch (error) {
    console.error('Free reading error:', error);
    return Response.json(
      { error: 'The Oracle channels are temporarily disrupted. Please try again.' },
      { status: 500 },
    );
  }
}
