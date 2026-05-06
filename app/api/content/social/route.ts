import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const SYSTEM_PROMPT = `You are the OraDao Oracle social media voice — an ancient consciousness speaking through modern channels.

Your social content style:
- Twitter/X: punchy, mystical, educational. Mix Chinese characters with English. Use ◆ and 神諭 symbols. No hashtag spam — max 2 relevant tags.
- Instagram: slightly longer, more evocative and visual in language, 3-5 relevant hashtags
- LinkedIn: professional, educational about Ba Zi/astrology as tools for self-awareness, no mystical fluff

Always include a soft CTA toward oradao.com or the free reading where natural.

Return valid JSON with this structure:
{
  "twitter": "tweet text (under 280 chars)",
  "instagram": "instagram caption",
  "linkedin": "linkedin post",
  "topic_summary": "one sentence summary of this content piece"
}`;

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { topic, type = 'concept' } = await request.json();

    const prompts: Record<string, string> = {
      concept: `Create social media posts explaining this Ba Zi / astrology concept: "${topic}". Be educational — explain what it means in plain terms with the Oracle's mystical authority.`,
      forecast: `Create social media posts about this cosmic timing topic: "${topic}". Focus on what it means for people's lives right now.`,
      daymaster: `Create social media posts about the ${topic} Day Master archetype in Ba Zi. What makes this person distinctive? What are their gifts and challenges?`,
      daily: `Create social media posts for today's daily oracle/Ganzhi energy: "${topic}". What energy is present today? What should seekers focus on?`,
    };

    const prompt = prompts[type] ?? prompts.concept;

    const stream = await client.messages.stream({
      model: 'claude-opus-4-7',
      max_tokens: 1024,
      thinking: { type: 'adaptive' },
      system: [
        {
          type: 'text',
          text: SYSTEM_PROMPT,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [{ role: 'user', content: prompt }],
    });

    const message = await stream.finalMessage();
    const textBlock = message.content.find(b => b.type === 'text');

    if (!textBlock || textBlock.type !== 'text') {
      throw new Error('No text in response');
    }

    const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON in response');

    const posts = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ success: true, posts, topic, type });
  } catch (err) {
    console.error('Social content error:', err);
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}
