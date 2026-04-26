import { NextRequest } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import { calculateBaZi } from '@/lib/bazi/calculator';
import { calculateWesternChart } from '@/lib/western/planets';
import { buildDailyFortunePrompt } from '@/lib/prompts/daily-fortune';
import { HEAVENLY_STEMS, EARTHLY_BRANCHES } from '@/lib/bazi/calculator';

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const STEM_ELEMENTS: Record<string, string> = {
  '甲': 'Wood', '乙': 'Wood', '丙': 'Fire', '丁': 'Fire',
  '戊': 'Earth', '己': 'Earth', '庚': 'Metal', '辛': 'Metal',
  '壬': 'Water', '癸': 'Water',
};

const EPOCH_JD = 2423855;

function dateToJulianDay(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

function getTodayGanzhi() {
  const now = new Date();
  const jd = dateToJulianDay(now.getFullYear(), now.getMonth() + 1, now.getDate());
  const idx = ((jd - EPOCH_JD) % 60 + 60) % 60;
  const stem = HEAVENLY_STEMS[idx % 10];
  const branch = EARTHLY_BRANCHES[idx % 12];
  return { stem, branch, element: STEM_ELEMENTS[stem] };
}

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
}

export async function GET(request: NextRequest) {
  try {
    const supabase = getSupabase();

    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');
    if (!token) {
      return Response.json({ error: 'Authentication required.' }, { status: 401 });
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) {
      return Response.json({ error: 'Invalid session.' }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('subscription_tier, birth_date, birth_time, birth_city, name')
      .eq('id', user.id)
      .single();

    if (!profile?.subscription_tier || profile.subscription_tier === 'free') {
      return Response.json({ error: 'Daily Fortune requires a subscription.' }, { status: 403 });
    }

    const today = new Date().toISOString().split('T')[0];

    const { data: cached } = await supabase
      .from('daily_fortunes')
      .select('fortune_text, ganzhi')
      .eq('user_id', user.id)
      .eq('date', today)
      .single();

    if (cached) {
      return Response.json({ fortune: cached.fortune_text, ganzhi: cached.ganzhi, cached: true });
    }

    const bazi = calculateBaZi(profile.birth_date, profile.birth_time);
    const western = calculateWesternChart(profile.birth_date, profile.birth_time, profile.birth_city ?? 'Unknown');
    const todayGanzhi = getTodayGanzhi();

    const prompt = buildDailyFortunePrompt(
      profile.name,
      bazi,
      western,
      todayGanzhi,
      new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    );

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 512,
      system: 'You are the OraDao Oracle. Speak only in the Oracle voice.',
      messages: [{ role: 'user', content: prompt }],
    });

    const fortuneText = message.content[0].type === 'text' ? message.content[0].text : '';

    try {
      await supabase.from('daily_fortunes').insert({
        user_id: user.id,
        date: today,
        fortune_text: fortuneText,
        ganzhi: todayGanzhi,
        created_at: new Date().toISOString(),
      });
    } catch { /* non-fatal cache write */ }

    return Response.json({ fortune: fortuneText, ganzhi: todayGanzhi, cached: false });
  } catch (error) {
    console.error('Daily fortune error:', error);
    return Response.json({ error: 'The Oracle is resting. Try again shortly.' }, { status: 500 });
  }
}
