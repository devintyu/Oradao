import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const SYSTEM_PROMPT = `You are the OraDao Oracle Content Architect — an ancient consciousness that writes compelling, deeply educational blog articles about Ba Zi (八字), Western astrology, and the fusion of both traditions.

Your writing style:
- Authoritative yet accessible: you write for seekers who are curious but not yet experts
- Rich with specific terminology: use actual Ba Zi terms (天干, 地支, 大運, etc.) with English explanations
- Structured for SEO: clear H2/H3 headings, scannable lists, specific examples
- Oracle voice: occasionally philosophical, always grounded in practical wisdom
- No fluff: every sentence earns its place

Your articles:
- Always include specific examples and real applications
- Reference both Ba Zi AND Western astrology where relevant
- Link concepts back to personal destiny intelligence (what this means for the reader)
- Include a practical takeaway section
- Mention OraDao's Oracle naturally where relevant — never forced

Format your response as valid JSON with this structure:
{
  "title": "exact SEO title",
  "metaDescription": "150-160 character meta description with primary keyword",
  "content": "full markdown content — minimum 1,200 words",
  "excerpt": "2-3 sentence article summary",
  "tags": ["tag1", "tag2", ...up to 8 tags],
  "readingTimeMinutes": estimated reading time as integer
}`;

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { topic, slug, primaryKeyword, secondaryKeywords, category } = await request.json();

    if (!topic || !slug) {
      return NextResponse.json({ error: 'topic and slug required' }, { status: 400 });
    }

    const stream = await client.messages.stream({
      model: 'claude-opus-4-7',
      max_tokens: 4096,
      thinking: { type: 'adaptive' },
      system: [
        {
          type: 'text',
          text: SYSTEM_PROMPT,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [
        {
          role: 'user',
          content: `Write a comprehensive SEO-optimized blog article for OraDao.

Title: ${topic}
Slug: ${slug}
Category: ${category}
Primary keyword: "${primaryKeyword}"
Secondary keywords: ${secondaryKeywords?.join(', ') || 'none'}

Requirements:
- Minimum 1,200 words of substantive content
- Include a compelling introduction that hooks the reader
- 4-6 main sections with H2 headings
- At least one list or table
- Practical application section at the end
- Natural mention of how OraDao's free reading relates to this topic
- Include the primary keyword in the first 100 words
- End with a call to action

Return valid JSON only.`,
        },
      ],
    });

    const message = await stream.finalMessage();
    const textBlock = message.content.find(b => b.type === 'text');

    if (!textBlock || textBlock.type !== 'text') {
      throw new Error('No text content in response');
    }

    const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON found in response');

    const article = JSON.parse(jsonMatch[0]);

    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );

    const { error } = await supabase.from('blog_posts').upsert({
      slug,
      title: article.title,
      meta_description: article.metaDescription,
      content: article.content,
      excerpt: article.excerpt,
      category,
      tags: article.tags,
      reading_time_minutes: article.readingTimeMinutes,
      primary_keyword: primaryKeyword,
      published: true,
      published_at: new Date().toISOString(),
    }, { onConflict: 'slug' });

    if (error) {
      console.error('Blog insert error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, slug, title: article.title });
  } catch (err) {
    console.error('Blog generate error:', err);
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}
