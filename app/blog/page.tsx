import Link from 'next/link';
import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import { CATEGORIES } from '@/content/blog-topics';

export const metadata: Metadata = {
  title: 'Ba Zi & Astrology Blog — Destiny Intelligence | OraDao',
  description: 'Deep-dive articles on Ba Zi Four Pillars, Western astrology, Da Yun timing, Day Master profiles, and the East × West fusion of destiny intelligence.',
  alternates: { canonical: 'https://oradao.com/blog' },
};

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  reading_time_minutes: number;
  published_at: string;
}

async function getPosts(category?: string): Promise<BlogPost[]> {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );

    let query = supabase
      .from('blog_posts')
      .select('slug, title, excerpt, category, tags, reading_time_minutes, published_at')
      .eq('published', true)
      .order('published_at', { ascending: false })
      .limit(50);

    if (category) query = query.eq('category', category);

    const { data } = await query;
    return (data as BlogPost[]) ?? [];
  } catch {
    return [];
  }
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://oradao.com/blog' },
  ],
};

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const posts = await getPosts(category);
  const activeCategory = CATEGORIES.find(c => c.slug === category);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="min-h-screen bg-deep text-cream">
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.95)] backdrop-blur-sm px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-noto-sc text-gold text-xl">神諭之道</span>
            <span className="font-cinzel text-cream text-sm hidden sm:block">OraDao</span>
          </Link>
          <Link href="/reading/free" className="bg-gold text-deep px-5 py-2 text-sm font-cinzel font-bold hover:bg-[#d4a830] transition-all">
            Free Reading
          </Link>
        </nav>

        <div className="pt-20 max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <div className="font-noto-sc text-gold text-3xl mb-3">智慧</div>
            <h1 className="font-cinzel text-cream text-3xl md:text-4xl mb-4">
              {activeCategory ? activeCategory.name : 'Destiny Intelligence Blog'}
            </h1>
            <p className="text-[rgba(240,232,212,0.65)] max-w-2xl mx-auto">
              {activeCategory
                ? activeCategory.description
                : 'Deep knowledge on Ba Zi Four Pillars, Western astrology, and the fusion of ancient wisdom traditions.'}
            </p>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            <Link
              href="/blog"
              className={`px-4 py-1.5 text-xs font-cinzel transition-all ${
                !category
                  ? 'bg-gold text-deep'
                  : 'border border-[rgba(196,152,40,0.3)] text-[rgba(240,232,212,0.7)] hover:border-gold hover:text-gold'
              }`}
            >
              All
            </Link>
            {CATEGORIES.map(cat => (
              <Link
                key={cat.slug}
                href={`/blog?category=${cat.slug}`}
                className={`px-4 py-1.5 text-xs font-cinzel transition-all ${
                  category === cat.slug
                    ? 'bg-gold text-deep'
                    : 'border border-[rgba(196,152,40,0.3)] text-[rgba(240,232,212,0.7)] hover:border-gold hover:text-gold'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-20">
              <div className="font-noto-sc text-gold text-4xl mb-4 animate-pulse">神諭</div>
              <p className="text-[rgba(240,232,212,0.55)] font-cinzel">
                The Oracle is composing wisdom. Articles arriving soon.
              </p>
              <Link
                href="/reading/free"
                className="inline-block mt-8 border border-[rgba(196,152,40,0.4)] text-gold px-8 py-3 font-cinzel text-sm hover:border-gold transition-all"
              >
                Receive Your Free Reading →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map(post => {
                const catInfo = CATEGORIES.find(c => c.slug === post.category);
                return (
                  <article key={post.slug} className="oracle-card rounded-sm p-6 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      {catInfo && (
                        <span className="text-jade text-xs font-cinzel">{catInfo.name}</span>
                      )}
                      <span className="text-[rgba(240,232,212,0.45)] text-xs">·</span>
                      <span className="text-[rgba(240,232,212,0.45)] text-xs">{post.reading_time_minutes} min read</span>
                    </div>
                    <h2 className="font-cinzel text-cream text-base leading-snug mb-3 flex-1">
                      <Link href={`/blog/${post.slug}`} className="hover:text-gold transition-colors">
                        {post.title}
                      </Link>
                    </h2>
                    {post.excerpt && (
                      <p className="text-[rgba(240,232,212,0.65)] text-sm leading-relaxed mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-[rgba(196,152,40,0.1)]">
                      <span className="text-[rgba(240,232,212,0.45)] text-xs">
                        {new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <Link href={`/blog/${post.slug}`} className="text-gold text-xs font-cinzel hover:underline">
                        Read →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
