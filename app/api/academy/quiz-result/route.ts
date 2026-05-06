import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { client, AI_MODELS } from '@/lib/ai/model-router';
import { trackUsage } from '@/lib/ai/track-usage';

function getAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}

export async function POST(request: NextRequest) {
  try {
    const { quizType, answers, result, email } = await request.json();

    // Score with Haiku
    const scoringRes = await client.messages.create({
      model: AI_MODELS.haiku,
      max_tokens: 256,
      system: [{ type: 'text', text: 'You are a quiz scoring assistant. Given quiz answers, confirm or refine the result label. Return JSON: {"confirmedResult": "result_key", "confidence": 0-100}', cache_control: { type: 'ephemeral' } }],
      messages: [{ role: 'user', content: `Quiz type: ${quizType}\nAnswers: ${JSON.stringify(answers)}\nInitial result: ${result}\n\nConfirm or refine.` }],
    });

    await trackUsage({ taskType: 'quiz-score', modelUsed: AI_MODELS.haiku, inputTokens: scoringRes.usage.input_tokens, outputTokens: scoringRes.usage.output_tokens, feature: 'quiz' });

    const scoreText = scoringRes.content.find(b => b.type === 'text')?.text ?? '';
    let confirmedResult = result;
    try {
      const parsed = JSON.parse(scoreText.match(/\{[\s\S]*\}/)?.[0] ?? '{}');
      confirmedResult = parsed.confirmedResult ?? result;
    } catch { /* use original */ }

    // Save to DB
    const supabase = getAdmin();
    await supabase.from('quiz_results').insert({
      quiz_type: quizType,
      answers,
      result: confirmedResult,
      email: email || null,
    });

    // Check if email already exists as a lead
    if (email) {
      await supabase.from('leads').upsert({ email, focus_area: `Quiz: ${quizType}` }, { onConflict: 'email', ignoreDuplicates: true });
    }

    return NextResponse.json({ success: true, result: confirmedResult });
  } catch (err) {
    console.error('Quiz result error:', err);
    return NextResponse.json({ success: true, result: 'unknown' });
  }
}
