import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { client, selectModel, AI_MODELS } from '@/lib/ai/model-router';
import { trackUsage } from '@/lib/ai/track-usage';

const SYSTEM_PROMPT = `You are the OraDao Oracle Academy — writing genuinely educational content about Eastern and Western destiny wisdom systems.

Your content must be:
- Factually accurate with real historical context
- Written for complete beginners who know nothing about these systems
- Include real Chinese characters with pinyin and translations
- Deeply educational — users should genuinely understand the concept after reading
- Each lesson teaches rather than just describes

Format your response as valid JSON:
{
  "content": "full markdown content (800-1200 words)",
  "summary": "2-3 sentence summary",
  "keyTakeaways": ["takeaway 1", "takeaway 2", "takeaway 3", "takeaway 4", "takeaway 5"],
  "quiz": [
    {"q": "question", "options": ["A", "B", "C", "D"], "answer": 0}
  ],
  "readingTimeMinutes": 8
}`;

const OUTLINE_PROMPT = `You are creating lesson outlines for an astrology education platform.
Given a lesson topic, create a structured outline with section headings and key points.
Return JSON: { "outline": ["## Section 1", "key point", "## Section 2", ...] }`;

function getAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}

export async function POST(request: NextRequest) {
  const auth = request.headers.get('authorization');
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { pathSlug, lessonSlug, title, keyFacts, accessTier, orderIndex, wordCount = 1000 } = await request.json();

    // Step 1: Generate outline with Haiku (cheap)
    const outlineRes = await client.messages.create({
      model: AI_MODELS.haiku,
      max_tokens: 512,
      system: [{ type: 'text', text: OUTLINE_PROMPT, cache_control: { type: 'ephemeral' } }],
      messages: [{ role: 'user', content: `Create an outline for: "${title}"\nKey facts to cover: ${keyFacts}` }],
    });
    const outlineText = outlineRes.content.find(b => b.type === 'text')?.text ?? '';
    await trackUsage({ taskType: 'lesson-outline', modelUsed: AI_MODELS.haiku, inputTokens: outlineRes.usage.input_tokens, outputTokens: outlineRes.usage.output_tokens, feature: 'academy-generation' });

    const outlineJson = JSON.parse(outlineText.match(/\{[\s\S]*\}/)?.[0] ?? '{"outline":[]}');

    // Step 2: Generate full content with Sonnet
    const contentRes = await client.messages.create({
      model: AI_MODELS.sonnet,
      max_tokens: 4096,
      system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
      messages: [{
        role: 'user',
        content: `Generate a complete lesson for the OraDao Oracle Academy.

Title: "${title}"
Target length: ${wordCount} words
Key facts to include: ${keyFacts}
Outline to follow: ${outlineJson.outline.join('\n')}

Requirements:
- Use real Chinese characters with pinyin
- Include historical context where relevant
- Explain the practical significance for a seeker
- End with a clear connection to how OraDao uses this knowledge
- Include 3 quiz questions that test genuine understanding (not memorization)

Return valid JSON only.`,
      }],
    });

    await trackUsage({ taskType: 'lesson-full-content', modelUsed: AI_MODELS.sonnet, inputTokens: contentRes.usage.input_tokens, outputTokens: contentRes.usage.output_tokens, feature: 'academy-generation' });

    const contentText = contentRes.content.find(b => b.type === 'text')?.text ?? '';
    const lessonData = JSON.parse(contentText.match(/\{[\s\S]*\}/)?.[0] ?? '{}');

    if (!lessonData.content) throw new Error('No content generated');

    // Step 3: Store in Supabase
    const supabase = getAdmin();

    // Get path_id
    let pathId: string | null = null;
    const { data: pathRow } = await supabase.from('academy_paths').select('id').eq('slug', pathSlug).single();
    if (pathRow) pathId = pathRow.id;

    const { error } = await supabase.from('academy_lessons').upsert({
      path_id: pathId,
      slug: lessonSlug,
      title,
      content: lessonData.content,
      summary: lessonData.summary,
      key_takeaways: lessonData.keyTakeaways ?? [],
      access_tier: accessTier ?? 'free',
      order_index: orderIndex ?? 1,
      estimated_minutes: lessonData.readingTimeMinutes ?? 8,
      has_quiz: (lessonData.quiz?.length ?? 0) > 0,
      quiz_data: lessonData.quiz ?? [],
      published: true,
    }, { onConflict: 'slug' });

    if (error) throw new Error(error.message);

    return NextResponse.json({ success: true, slug: lessonSlug, title });
  } catch (err) {
    console.error('Lesson generate error:', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
