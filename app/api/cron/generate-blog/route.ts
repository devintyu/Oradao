import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { BLOG_TOPICS } from '@/content/blog-topics';

function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();

    // Get slugs of already-published posts
    const { data: existing } = await supabase
      .from('blog_posts')
      .select('slug')
      .eq('published', true);

    const publishedSlugs = new Set((existing ?? []).map((r: { slug: string }) => r.slug));

    // Find the next unpublished topic
    const next = BLOG_TOPICS.find(t => !publishedSlugs.has(t.slug));

    if (!next) {
      return NextResponse.json({ message: 'All topics published', total: BLOG_TOPICS.length });
    }

    // Call the generate API
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://oradao.com';
    const res = await fetch(`${baseUrl}/api/blog/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${cronSecret}`,
      },
      body: JSON.stringify({
        topic: next.title,
        slug: next.slug,
        primaryKeyword: next.primaryKeyword,
        secondaryKeywords: next.secondaryKeywords,
        category: next.category,
      }),
    });

    if (!res.ok) {
      const err = await res.json();
      return NextResponse.json({ error: err.error ?? 'Generate failed' }, { status: 500 });
    }

    const result = await res.json();
    return NextResponse.json({ success: true, published: result.slug, remaining: BLOG_TOPICS.length - publishedSlugs.size - 1 });
  } catch (err) {
    console.error('Cron error:', err);
    return NextResponse.json({ error: 'Cron failed' }, { status: 500 });
  }
}
