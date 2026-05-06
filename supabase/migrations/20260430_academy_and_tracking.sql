-- AI_USAGE: Track every Claude API call for cost monitoring
CREATE TABLE IF NOT EXISTS ai_usage (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  task_type TEXT NOT NULL,
  model_used TEXT NOT NULL,
  input_tokens INTEGER DEFAULT 0,
  output_tokens INTEGER DEFAULT 0,
  cached_tokens INTEGER DEFAULT 0,
  estimated_cost DECIMAL(10,6) DEFAULT 0,
  feature TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_ai_usage_user ON ai_usage(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_usage_task ON ai_usage(task_type);
CREATE INDEX IF NOT EXISTS idx_ai_usage_created ON ai_usage(created_at DESC);
ALTER TABLE ai_usage ENABLE ROW LEVEL SECURITY;

-- ACADEMY_PATHS
CREATE TABLE IF NOT EXISTS academy_paths (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT,
  icon TEXT,
  tradition TEXT,
  access_tier TEXT DEFAULT 'free',
  lesson_count INTEGER DEFAULT 0,
  estimated_minutes INTEGER,
  order_index INTEGER,
  published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_academy_paths_slug ON academy_paths(slug);

-- ACADEMY_LESSONS
CREATE TABLE IF NOT EXISTS academy_lessons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  path_id UUID REFERENCES academy_paths(id),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  summary TEXT,
  key_takeaways TEXT[],
  access_tier TEXT DEFAULT 'free',
  order_index INTEGER,
  estimated_minutes INTEGER,
  has_quiz BOOLEAN DEFAULT FALSE,
  quiz_data JSONB,
  published BOOLEAN DEFAULT TRUE,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_academy_lessons_path ON academy_lessons(path_id);
CREATE INDEX IF NOT EXISTS idx_academy_lessons_slug ON academy_lessons(slug);
ALTER TABLE academy_lessons ENABLE ROW LEVEL SECURITY;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='academy_lessons' AND policyname='Lessons are publicly readable') THEN
    CREATE POLICY "Lessons are publicly readable" ON academy_lessons FOR SELECT USING (published = true);
  END IF;
END $$;

-- ACADEMY_PROGRESS
CREATE TABLE IF NOT EXISTS academy_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  lesson_id UUID REFERENCES academy_lessons(id),
  completed BOOLEAN DEFAULT FALSE,
  quiz_score INTEGER,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, lesson_id)
);
CREATE INDEX IF NOT EXISTS idx_academy_progress_user ON academy_progress(user_id);
ALTER TABLE academy_progress ENABLE ROW LEVEL SECURITY;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='academy_progress' AND policyname='Users can view own progress') THEN
    CREATE POLICY "Users can view own progress" ON academy_progress FOR SELECT USING (auth.uid() = user_id);
    CREATE POLICY "Users can insert own progress" ON academy_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
    CREATE POLICY "Users can update own progress" ON academy_progress FOR UPDATE USING (auth.uid() = user_id);
  END IF;
END $$;

-- QUIZ_RESULTS
CREATE TABLE IF NOT EXISTS quiz_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  quiz_type TEXT,
  answers JSONB,
  result TEXT,
  email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_quiz_results_email ON quiz_results(email);
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;

-- BLOG_POSTS
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  meta_description TEXT,
  content TEXT NOT NULL,
  excerpt TEXT,
  category TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  primary_keyword TEXT,
  reading_time_minutes INTEGER DEFAULT 5,
  published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published, published_at DESC);
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='blog_posts' AND policyname='Blog posts are publicly readable') THEN
    CREATE POLICY "Blog posts are publicly readable" ON blog_posts FOR SELECT USING (published = true);
  END IF;
END $$;
