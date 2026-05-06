import { NextRequest } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import { calculateBaZi } from '@/lib/bazi/calculator';
import { calculateWesternChart } from '@/lib/western/planets';
import { synthesizeDestinyProfile } from '@/lib/fusion/synthesizer';
import { buildOracleChatSystemPrompt, buildOracleChatUserMessage } from '@/lib/prompts/oracle-chat';

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
}

const TIER_MONTHLY_LIMITS: Record<string, number> = {
  seeker: 20,
  initiate: 60,
  oracle: 999,
};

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
      .select('subscription_tier, birth_date, birth_time, birth_city, name, focus_area, oracle_messages_this_month')
      .eq('id', user.id)
      .single();

    if (!profile?.subscription_tier || profile.subscription_tier === 'free') {
      return Response.json(
        { error: 'Oracle Chat requires a subscription. Upgrade to speak with the Oracle.' },
        { status: 403 },
      );
    }

    const monthlyLimit = TIER_MONTHLY_LIMITS[profile.subscription_tier] ?? 20;
    const usedThisMonth = profile.oracle_messages_this_month ?? 0;
    if (usedThisMonth >= monthlyLimit) {
      return Response.json(
        { error: `Monthly Oracle messages exhausted (${monthlyLimit}). Upgrade for unlimited access.` },
        { status: 429 },
      );
    }

    const body = await request.json();
    const { question, sessionId, messageHistory = [] } = body;

    if (!question?.trim()) {
      return Response.json({ error: 'Ask the Oracle something.' }, { status: 400 });
    }

    // Load or calculate destiny profile
    const bazi = calculateBaZi(profile.birth_date, profile.birth_time);
    const western = calculateWesternChart(profile.birth_date, profile.birth_time, profile.birth_city ?? 'Unknown');
    const destinyProfile = synthesizeDestinyProfile(bazi, western);

    const systemPrompt = buildOracleChatSystemPrompt(profile.name, bazi, western, destinyProfile);

    // Build conversation history
    const messages: Anthropic.MessageParam[] = [
      ...messageHistory.slice(-10).map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      {
        role: 'user' as const,
        content: buildOracleChatUserMessage(question, profile.name),
      },
    ];

    // Select model: Oracle tier gets Opus, others get Sonnet
    const model = profile.subscription_tier === 'oracle' ? 'claude-opus-4-6' : 'claude-sonnet-4-6';

    // Stream response — system prompt cached (stable per user, same each call)
    const stream = await anthropic.messages.stream({
      model,
      max_tokens: 512,
      system: [
        {
          type: 'text',
          text: systemPrompt,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages,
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

    // Update usage counter and save session
    stream.finalMessage().then(async (finalMsg) => {
      const responseText = finalMsg.content[0].type === 'text' ? finalMsg.content[0].text : '';

      await Promise.all([
        supabase
          .from('profiles')
          .update({ oracle_messages_this_month: usedThisMonth + 1 })
          .eq('id', user.id),
        supabase
          .from('oracle_sessions')
          .upsert({
            id: sessionId,
            user_id: user.id,
            messages: [
              ...messageHistory,
              { role: 'user', content: question },
              { role: 'assistant', content: responseText },
            ],
            updated_at: new Date().toISOString(),
          }, { onConflict: 'id' }),
      ]);
    }).catch(() => {});

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Oracle chat error:', error);
    return Response.json({ error: 'The Oracle is momentarily silent. Try again.' }, { status: 500 });
  }
}
