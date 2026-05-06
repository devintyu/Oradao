'use client';

import Link from 'next/link';
import { useSubscriptionTier } from '@/lib/hooks/use-subscription-tier';
import { canAccessTier, type Tier } from '@/lib/academy/access';

interface LessonMeta {
  slug: string;
  title: string;
  accessTier: string;
  estimatedMinutes: number;
  quizCount: number;
}

const TIER_COLORS: Record<string, string> = {
  free:     'text-jade',
  seeker:   'text-gold',
  initiate: 'text-gold',
  oracle:   'text-[#9B6FD4]',
};

const TIER_LABELS: Record<string, string> = {
  free:     'Free',
  seeker:   'Seeker+',
  initiate: 'Initiate+',
  oracle:   'Oracle Only',
};

export function LessonList({ pathSlug, lessons }: { pathSlug: string; lessons: LessonMeta[] }) {
  const { tier, loading } = useSubscriptionTier();

  const freeLessons = lessons.filter(l => l.accessTier === 'free');
  const paidLessons = lessons.filter(l => l.accessTier !== 'free');

  return (
    <>
      {freeLessons.length > 0 && (
        <section className="mb-10">
          <div className="text-jade text-xs font-cinzel tracking-wider mb-4 uppercase">Free Lessons</div>
          <div className="space-y-3">
            {freeLessons.map((lesson, i) => (
              <Link
                key={lesson.slug}
                href={`/academy/${pathSlug}/${lesson.slug}`}
                className="oracle-card rounded-sm p-5 flex items-center gap-4 hover:border-[rgba(196,152,40,0.4)] transition-all group"
              >
                <div className="w-8 h-8 rounded-full border border-jade flex items-center justify-center flex-shrink-0 text-jade text-xs font-cinzel">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-cinzel text-cream text-sm group-hover:text-gold transition-colors mb-0.5">{lesson.title}</div>
                  <div className="text-[rgba(240,232,212,0.5)] text-xs">{lesson.estimatedMinutes} min · {lesson.quizCount} quiz questions</div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-jade text-xs border border-[rgba(61,139,111,0.3)] px-2 py-0.5 font-cinzel">Free</span>
                  <span className="text-gold text-sm">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {paidLessons.length > 0 && (
        <section className="mb-10">
          <div className="text-gold text-xs font-cinzel tracking-wider mb-4 uppercase">Premium Lessons</div>
          <div className="space-y-3">
            {paidLessons.map((lesson, i) => {
              const tierLabel = TIER_LABELS[lesson.accessTier] ?? 'Seeker+';
              const tierColor = TIER_COLORS[lesson.accessTier] ?? 'text-gold';
              const hasAccess = !loading && canAccessTier(tier, lesson.accessTier as Tier);

              if (hasAccess) {
                return (
                  <Link
                    key={lesson.slug}
                    href={`/academy/${pathSlug}/${lesson.slug}`}
                    className="oracle-card rounded-sm p-5 flex items-center gap-4 hover:border-[rgba(196,152,40,0.4)] transition-all group"
                  >
                    <div className="w-8 h-8 rounded-full border border-gold flex items-center justify-center flex-shrink-0 text-gold text-xs font-cinzel">
                      {freeLessons.length + i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-cinzel text-cream text-sm group-hover:text-gold transition-colors mb-0.5">{lesson.title}</div>
                      <div className="text-[rgba(240,232,212,0.5)] text-xs">{lesson.estimatedMinutes} min · {lesson.quizCount} quiz questions</div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className={`text-xs border border-[rgba(196,152,40,0.3)] px-2 py-0.5 font-cinzel ${tierColor}`}>{tierLabel}</span>
                      <span className="text-gold text-sm">→</span>
                    </div>
                  </Link>
                );
              }

              return (
                <div key={lesson.slug} className="oracle-card rounded-sm p-5 flex items-center gap-4 opacity-75">
                  <div className="w-8 h-8 rounded-full border border-[rgba(196,152,40,0.3)] flex items-center justify-center flex-shrink-0 text-[rgba(240,232,212,0.4)] text-xs font-cinzel">
                    {freeLessons.length + i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-cinzel text-[rgba(240,232,212,0.6)] text-sm mb-0.5">{lesson.title}</div>
                    <div className="text-[rgba(240,232,212,0.4)] text-xs">{lesson.estimatedMinutes} min</div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`text-xs border border-[rgba(196,152,40,0.3)] px-2 py-0.5 font-cinzel ${tierColor}`}>{tierLabel}</span>
                    <span className="text-[rgba(240,232,212,0.3)]">🔒</span>
                  </div>
                </div>
              );
            })}
          </div>
          {!loading && !canAccessTier(tier, 'seeker') && (
            <div className="mt-6 oracle-card rounded-sm p-5 text-center">
              <p className="text-[rgba(240,232,212,0.65)] text-sm mb-4">
                Unlock all premium lessons with a Seeker membership — start free, upgrade anytime.
              </p>
              <Link href="/pricing" className="inline-block bg-gold text-deep px-6 py-2.5 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all">
                View Membership Plans →
              </Link>
            </div>
          )}
        </section>
      )}
    </>
  );
}
