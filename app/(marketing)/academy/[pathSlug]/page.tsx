import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ACADEMY_PATHS } from '@/content/academy/paths';
import { getLessonsByPath } from '@/content/academy';
import { LessonList } from './lesson-list';

export async function generateStaticParams() {
  return ACADEMY_PATHS.map(p => ({ pathSlug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pathSlug: string }> }): Promise<Metadata> {
  const { pathSlug } = await params;
  const path = ACADEMY_PATHS.find(p => p.slug === pathSlug);
  if (!path) return { title: 'Path Not Found' };
  return {
    title: `${path.title} — ${path.subtitle} | OraDao Academy`,
    description: path.description,
    alternates: { canonical: `https://oradao.com/academy/${path.slug}` },
  };
}

export default async function PathPage({ params }: { params: Promise<{ pathSlug: string }> }) {
  const { pathSlug } = await params;
  const path = ACADEMY_PATHS.find(p => p.slug === pathSlug);
  if (!path) notFound();

  const lessons = getLessonsByPath(pathSlug);
  const lessonMetas = lessons.map(l => ({
    slug: l.slug,
    title: l.title,
    accessTier: l.accessTier,
    estimatedMinutes: l.estimatedMinutes,
    quizCount: l.quiz.length,
  }));
  const freeLessons = lessons.filter(l => l.accessTier === 'free');

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
      { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://oradao.com/academy' },
      { '@type': 'ListItem', position: 3, name: path.title, item: `https://oradao.com/academy/${path.slug}` },
    ],
  };

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${path.title} — ${path.subtitle}`,
    description: path.description,
    provider: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <div className="min-h-screen bg-deep text-cream">
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.95)] backdrop-blur-sm px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-noto-sc text-gold text-xl">神諭之道</span>
            <span className="font-cinzel text-cream text-sm hidden sm:block">OraDao</span>
          </Link>
          <Link href="/reading/free" className="bg-gold text-deep px-5 py-2 text-sm font-cinzel font-bold hover:bg-[#d4a830] transition-all">Free Reading</Link>
        </nav>

        <div className="pt-20 max-w-4xl mx-auto px-6 py-16">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="flex items-center gap-2 text-xs text-[rgba(240,232,212,0.45)] mb-8">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>›</span>
            <Link href="/academy" className="hover:text-gold transition-colors">Academy</Link>
            <span>›</span>
            <span className="text-[rgba(240,232,212,0.7)]">{path.title}</span>
          </nav>

          {/* Path header */}
          <div className="mb-10">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-5xl">{path.icon}</span>
              <div>
                <div className="font-noto-sc text-jade text-sm mb-1">{path.subtitle}</div>
                <h1 className="font-cinzel text-cream text-2xl md:text-3xl">{path.title}</h1>
              </div>
            </div>
            <p className="text-[rgba(240,232,212,0.7)] leading-relaxed mb-4">{path.description}</p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[rgba(240,232,212,0.5)]">
              <span>{path.lessonCount} lessons</span>
              <span>·</span>
              <span>~{path.estimatedMinutes} min total</span>
              <span>·</span>
              <span className="text-jade">{freeLessons.length} free lessons</span>
            </div>
          </div>

          <LessonList pathSlug={pathSlug} lessons={lessonMetas} />

          {/* Start CTA */}
          {freeLessons.length > 0 && (
            <div className="text-center mt-8">
              <Link
                href={`/academy/${pathSlug}/${freeLessons[0].slug}`}
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all"
              >
                Begin Lesson 1 — Free →
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
