import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getLessonBySlug } from '@/content/academy';

function getAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}

export async function POST(request: NextRequest) {
  try {
    const { lessonSlug, action, quizScore } = await request.json();
    const lesson = getLessonBySlug(lessonSlug);
    if (!lesson) return NextResponse.json({ error: 'Lesson not found' }, { status: 404 });

    // Increment view count regardless of auth
    const supabase = getAdmin();
    if (action === 'view') {
      await supabase.from('academy_lessons').update({ view_count: supabase.rpc('increment', { x: 1 }) as unknown as number }).eq('slug', lessonSlug);
    }

    // Auth-gated: track progress for signed-in users
    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) return NextResponse.json({ ok: true });

    const { data: { user } } = await supabase.auth.getUser(token);
    if (!user) return NextResponse.json({ ok: true });

    const { data: lessonRow } = await supabase.from('academy_lessons').select('id').eq('slug', lessonSlug).single();
    if (!lessonRow) return NextResponse.json({ ok: true });

    if (action === 'complete' || action === 'quiz') {
      await supabase.from('academy_progress').upsert({
        user_id: user.id,
        lesson_id: lessonRow.id,
        completed: true,
        quiz_score: quizScore ?? null,
        completed_at: new Date().toISOString(),
      }, { onConflict: 'user_id,lesson_id' });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Progress error:', err);
    return NextResponse.json({ ok: true });
  }
}

export async function GET(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  if (!token) return NextResponse.json({ progress: [] });

  try {
    const supabase = getAdmin();
    const { data: { user } } = await supabase.auth.getUser(token);
    if (!user) return NextResponse.json({ progress: [] });

    const { data } = await supabase
      .from('academy_progress')
      .select('lesson_id, completed, quiz_score, completed_at, academy_lessons(slug, title)')
      .eq('user_id', user.id)
      .eq('completed', true);

    return NextResponse.json({ progress: data ?? [] });
  } catch {
    return NextResponse.json({ progress: [] });
  }
}
