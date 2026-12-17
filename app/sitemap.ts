import { MetadataRoute } from 'next';
import { ACADEMY_PATHS } from '@/content/academy/paths';
import { createClient } from '@supabase/supabase-js';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://oradao.com';
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${base}/reading/free`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.85 },
    { url: `${base}/academy`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/legal`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.35 },
    { url: `${base}/refund-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/subscription-terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    // Fusion landing pages
    { url: `${base}/pattern-destiny`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/human-design-bazi`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/angel-numbers`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/manifestation-timing`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/chakras-five-elements`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    // SEO pages
    { url: `${base}/what-is-bazi`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/birth-chart-calculator`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/five-elements-test`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/shadow-work-guide`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${base}/manifestation-guide`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${base}/chakra-elements`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
  ];

  const academyPages: MetadataRoute.Sitemap = ACADEMY_PATHS.map(p => ({
    url: `${base}/academy/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  let blogPages: MetadataRoute.Sitemap = [];
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } },
    );
    const { data } = await supabase
      .from('blog_posts')
      .select('slug, published_at')
      .eq('published', true)
      .order('published_at', { ascending: false });

    blogPages = (data ?? []).map((post: { slug: string; published_at: string }) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.published_at),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));
  } catch {
    // Blog posts unavailable — sitemap still works with static + academy pages
  }

  return [...staticPages, ...academyPages, ...blogPages];
}
