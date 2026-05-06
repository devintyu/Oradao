import { NextRequest } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import { calculateBaZi } from '@/lib/bazi/calculator';
import { calculateWesternChart } from '@/lib/western/planets';
import { synthesizeDestinyProfile } from '@/lib/fusion/synthesizer';
import { buildFullReportPrompt } from '@/lib/prompts/full-report';

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
}

export async function POST(request: NextRequest) {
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
      .select('subscription_tier, report_purchased, birth_date, birth_time, birth_city, name, focus_area')
      .eq('id', user.id)
      .single();

    if (!profile?.report_purchased && (!profile?.subscription_tier || profile.subscription_tier === 'free')) {
      return Response.json({ error: 'Full report requires purchase or subscription.' }, { status: 403 });
    }

    const bazi = calculateBaZi(profile.birth_date, profile.birth_time);
    const western = calculateWesternChart(profile.birth_date, profile.birth_time, profile.birth_city ?? 'Unknown');
    const destinyProfile = synthesizeDestinyProfile(bazi, western);

    const prompt = buildFullReportPrompt(
      profile.name,
      bazi,
      western,
      destinyProfile,
      profile.focus_area ?? 'General',
    );

    // Cache both system prompt and destiny profile (both stable for this user)
    const stream = await anthropic.messages.stream({
      model: 'claude-sonnet-4-6',
      max_tokens: 8192,
      system: [
        {
          type: 'text',
          text: 'You are the OraDao Oracle delivering a complete premium destiny report. Speak with full Oracle authority.',
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: prompt,
              cache_control: { type: 'ephemeral' },
            },
          ],
        },
      ],
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`));
          }
        }
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
      },
    });

    stream.finalMessage().then(async (finalMsg) => {
      const reportText = finalMsg.content[0].type === 'text' ? finalMsg.content[0].text : '';
      await supabase.from('readings').insert({
        user_id: user.id,
        type: 'full_report',
        reading_text: reportText,
        bazi_chart: bazi,
        western_chart: western,
        destiny_profile: destinyProfile,
        created_at: new Date().toISOString(),
      });
    }).catch(() => {});

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Full report error:', error);
    return Response.json({ error: 'Report generation failed. Please try again.' }, { status: 500 });
  }
}
