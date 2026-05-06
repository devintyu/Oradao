import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import { CATEGORIES } from '@/content/blog-topics';

interface BlogPost {
  slug: string;
  title: string;
  meta_description: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  reading_time_minutes: number;
  published_at: string;
  primary_keyword: string;
}

function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

async function getPost(slug: string): Promise<BlogPost | null> {
  try {
    const supabase = getSupabaseAdmin();
    const { data } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single();
    return data as BlogPost | null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: 'Article Not Found' };

  return {
    title: post.title,
    description: post.meta_description,
    keywords: post.tags,
    authors: [{ name: 'OraDao Oracle' }],
    alternates: { canonical: `https://oradao.com/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.meta_description,
      type: 'article',
      publishedTime: post.published_at,
      authors: ['OraDao Oracle'],
      tags: post.tags,
      url: `https://oradao.com/blog/${post.slug}`,
      images: [{ url: '/Dragon-seal.png', width: 1254, height: 1254 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.meta_description,
      images: ['/Dragon-seal.png'],
    },
  };
}

function markdownToHtml(md: string): string {
  // Parse tables first (before line-level transforms)
  const lines = md.split('\n');
  const processed: string[] = [];
  let i = 0;

  while (i < lines.length) {
    // Detect table: line with | and next line is separator (|---|)
    if (
      lines[i]?.includes('|') &&
      lines[i + 1]?.match(/^\|[\s\-:|]+\|/)
    ) {
      const headerCells = lines[i].split('|').filter(c => c.trim()).map(c => c.trim());
      i += 2; // skip header + separator

      const rows: string[][] = [];
      while (i < lines.length && lines[i]?.includes('|') && !lines[i].match(/^\s*$/)) {
        rows.push(lines[i].split('|').filter(c => c.trim()).map(c => c.trim()));
        i++;
      }

      let table = '<div class="overflow-x-auto my-6"><table class="w-full text-sm border-collapse">';
      table += '<thead><tr>';
      for (const h of headerCells) {
        table += `<th class="border border-[rgba(196,152,40,0.2)] bg-[rgba(196,152,40,0.08)] text-gold px-3 py-2 text-left font-cinzel text-xs">${h}</th>`;
      }
      table += '</tr></thead><tbody>';
      for (const row of rows) {
        table += '<tr>';
        for (let c = 0; c < headerCells.length; c++) {
          table += `<td class="border border-[rgba(196,152,40,0.1)] text-[rgba(240,232,212,0.75)] px-3 py-2">${row[c] ?? ''}</td>`;
        }
        table += '</tr>';
      }
      table += '</tbody></table></div>';
      processed.push(table);
    } else {
      processed.push(lines[i]);
      i++;
    }
  }

  return processed.join('\n')
    .replace(/^### (.+)$/gm, '<h3 class="font-cinzel text-cream text-lg mt-8 mb-3">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="font-cinzel text-gold text-xl mt-10 mb-4">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="font-cinzel text-cream text-2xl mt-10 mb-5">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-cream">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="text-gold italic">$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-[rgba(196,152,40,0.1)] text-gold px-1 py-0.5 text-sm font-mono">$1</code>')
    .replace(/^\- (.+)$/gm, '<li class="flex items-start gap-2 text-[rgba(240,232,212,0.8)] mb-2"><span class="text-jade mt-1 flex-shrink-0">◆</span><span>$1</span></li>')
    .replace(/(<li[\s\S]+?<\/li>)/g, '<ul class="space-y-1 my-4 ml-2">$1</ul>')
    .replace(/^(?!<[h|u|l|<])(.*\S.*)$/gm, '<p class="text-[rgba(240,232,212,0.8)] leading-relaxed mb-4">$1</p>')
    .replace(/<p[^>]*><\/p>/g, '');
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const catInfo = CATEGORIES.find(c => c.slug === post.category);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.meta_description,
    author: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
    publisher: {
      '@type': 'Organization',
      name: 'OraDao',
      logo: { '@type': 'ImageObject', url: 'https://oradao.com/Dragon-seal.png' },
    },
    datePublished: post.published_at,
    dateModified: post.published_at,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://oradao.com/blog/${post.slug}` },
    keywords: post.tags.join(', '),
    image: 'https://oradao.com/Dragon-seal.png',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://oradao.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://oradao.com/blog/${post.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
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

        <article className="pt-20 max-w-3xl mx-auto px-6 py-16">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="flex items-center gap-2 text-xs text-[rgba(240,232,212,0.45)] mb-8">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>›</span>
            <Link href="/blog" className="hover:text-gold transition-colors">Blog</Link>
            {catInfo && (
              <>
                <span>›</span>
                <Link href={`/blog?category=${post.category}`} className="hover:text-gold transition-colors">{catInfo.name}</Link>
              </>
            )}
          </nav>

          {/* Header */}
          <header className="mb-12">
            {catInfo && (
              <div className="text-jade text-xs font-cinzel mb-3">{catInfo.name}</div>
            )}
            <h1 className="font-cinzel text-cream text-2xl md:text-3xl leading-tight mb-6">{post.title}</h1>
            {post.excerpt && (
              <p className="text-[rgba(240,232,212,0.72)] text-lg leading-relaxed mb-6 italic border-l-2 border-gold pl-4">
                {post.excerpt}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-4 text-[rgba(240,232,212,0.45)] text-xs">
              <span>OraDao Oracle</span>
              <span>·</span>
              <time dateTime={post.published_at}>
                {new Date(post.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </time>
              <span>·</span>
              <span>{post.reading_time_minutes} min read</span>
            </div>
          </header>

          {/* Content */}
          <div
            className="prose-oradao"
            dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }}
          />

          {/* Tags */}
          {post.tags?.length > 0 && (
            <div className="mt-12 pt-8 border-t border-[rgba(196,152,40,0.1)]">
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span
                    key={tag}
                    className="border border-[rgba(196,152,40,0.2)] text-[rgba(240,232,212,0.55)] text-xs px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 oracle-card rounded-sm p-8 text-center">
            <div className="font-noto-sc text-gold text-2xl mb-3">神諭之道</div>
            <p className="text-[rgba(240,232,212,0.72)] mb-6 leading-relaxed">
              Ready to see these concepts revealed in your own chart?
              The Oracle calculates your complete Ba Zi and Western chart — free.
            </p>
            <Link
              href="/reading/free"
              className="inline-block bg-gold text-deep px-8 py-3 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all"
            >
              Receive Your Free Oracle Reading →
            </Link>
          </div>

          {/* Back to blog */}
          <div className="mt-8 text-center">
            <Link href="/blog" className="text-[rgba(240,232,212,0.55)] text-sm hover:text-gold transition-colors font-cinzel">
              ← Back to Blog
            </Link>
          </div>
        </article>
      </div>
    </>
  );
}
