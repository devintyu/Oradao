-- OraDao Supabase Schema
-- Run this in the Supabase SQL editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- PROFILES: Extended user data beyond Supabase auth
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  name TEXT,
  birth_date DATE,
  birth_time TIME,
  birth_city TEXT,
  focus_area TEXT DEFAULT 'General',

  -- Subscription
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free','seeker','initiate','oracle')),
  subscription_status TEXT DEFAULT 'inactive',
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT,
  report_purchased BOOLEAN DEFAULT false,

  -- Usage tracking
  oracle_messages_this_month INTEGER DEFAULT 0,
  oracle_messages_reset_date DATE DEFAULT CURRENT_DATE,

  -- Computed/cached
  bazi_chart JSONB,
  western_chart JSONB,
  destiny_profile JSONB,

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- READINGS: All oracle readings (free + paid)
CREATE TABLE readings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('free','full_report','daily','compatibility')),
  reading_text TEXT NOT NULL,
  bazi_chart JSONB,
  western_chart JSONB,
  destiny_profile JSONB,
  focus_area TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ORACLE_SESSIONS: Chat session history
CREATE TABLE oracle_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  messages JSONB DEFAULT '[]',
  session_duration_seconds INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- LEADS: Free reading captures (pre-auth)
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  birth_date DATE,
  birth_time TIME,
  birth_city TEXT,
  focus_area TEXT,
  free_reading_text TEXT,
  bazi_chart JSONB,
  western_chart JSONB,
  destiny_profile JSONB,
  ip_address TEXT,
  converted_to_user BOOLEAN DEFAULT false,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- COMPATIBILITY: Compatibility analyses
CREATE TABLE compatibility (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  person_a_name TEXT NOT NULL,
  person_a_birth_date DATE NOT NULL,
  person_a_birth_time TIME,
  person_b_name TEXT NOT NULL,
  person_b_birth_date DATE NOT NULL,
  person_b_birth_time TIME,
  compatibility_score INTEGER,
  reading_text TEXT,
  bazi_comparison JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- DAILY_FORTUNES: Cached daily fortunes per user
CREATE TABLE daily_fortunes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  fortune_text TEXT NOT NULL,
  ganzhi JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- INDEXES
CREATE INDEX idx_readings_user_id ON readings(user_id);
CREATE INDEX idx_readings_type ON readings(type);
CREATE INDEX idx_oracle_sessions_user_id ON oracle_sessions(user_id);
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_daily_fortunes_user_date ON daily_fortunes(user_id, date);

-- ROW LEVEL SECURITY
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE oracle_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE compatibility ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_fortunes ENABLE ROW LEVEL SECURITY;

-- Profiles: users can only read/update their own
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Readings: users can view their own
CREATE POLICY "Users can view own readings" ON readings FOR SELECT USING (auth.uid() = user_id);

-- Oracle sessions: users can view their own
CREATE POLICY "Users can view own sessions" ON oracle_sessions FOR SELECT USING (auth.uid() = user_id);

-- Compatibility: users can view their own
CREATE POLICY "Users can view own compatibility" ON compatibility FOR SELECT USING (auth.uid() = user_id);

-- Daily fortunes: users can view their own
CREATE POLICY "Users can view own fortunes" ON daily_fortunes FOR SELECT USING (auth.uid() = user_id);

-- Service role bypass (for server-side operations)
-- The service role key bypasses RLS automatically

-- FUNCTION: Auto-create profile on new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, created_at)
  VALUES (NEW.id, NEW.email, NOW())
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- AI_USAGE: Track every Claude API call for cost monitoring
CREATE TABLE ai_usage (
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
CREATE INDEX idx_ai_usage_user ON ai_usage(user_id);
CREATE INDEX idx_ai_usage_task ON ai_usage(task_type);
CREATE INDEX idx_ai_usage_created ON ai_usage(created_at DESC);
ALTER TABLE ai_usage ENABLE ROW LEVEL SECURITY;

-- ACADEMY_PATHS: Learning path definitions
CREATE TABLE academy_paths (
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
CREATE INDEX idx_academy_paths_slug ON academy_paths(slug);

-- ACADEMY_LESSONS: Individual lesson content
CREATE TABLE academy_lessons (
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
CREATE INDEX idx_academy_lessons_path ON academy_lessons(path_id);
CREATE INDEX idx_academy_lessons_slug ON academy_lessons(slug);
ALTER TABLE academy_lessons ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Lessons are publicly readable" ON academy_lessons FOR SELECT USING (published = true);

-- ACADEMY_PROGRESS: User lesson completion tracking
CREATE TABLE academy_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  lesson_id UUID REFERENCES academy_lessons(id),
  completed BOOLEAN DEFAULT FALSE,
  quiz_score INTEGER,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, lesson_id)
);
CREATE INDEX idx_academy_progress_user ON academy_progress(user_id);
ALTER TABLE academy_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own progress" ON academy_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own progress" ON academy_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own progress" ON academy_progress FOR UPDATE USING (auth.uid() = user_id);

-- QUIZ_RESULTS: Standalone quiz results with email capture
CREATE TABLE quiz_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  quiz_type TEXT,
  answers JSONB,
  result TEXT,
  email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_quiz_results_email ON quiz_results(email);
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;

-- BLOG_POSTS: AI-generated SEO content
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_category ON blog_posts(category);
CREATE INDEX idx_blog_posts_published ON blog_posts(published, published_at DESC);

-- Blog posts are public — no RLS needed for reads
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Blog posts are publicly readable" ON blog_posts FOR SELECT USING (published = true);

-- FUNCTION: Reset monthly oracle message count
CREATE OR REPLACE FUNCTION reset_monthly_oracle_messages()
RETURNS VOID AS $$
BEGIN
  UPDATE profiles
  SET oracle_messages_this_month = 0,
      oracle_messages_reset_date = CURRENT_DATE
  WHERE oracle_messages_reset_date < DATE_TRUNC('month', CURRENT_DATE);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
