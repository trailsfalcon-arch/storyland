-- Enable uuid-ossp for uuid generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users (linked to auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  display_name TEXT,
  child_age INTEGER,
  preferred_language TEXT DEFAULT 'en',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Stories
CREATE TABLE public.stories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT,
  age_min INTEGER NOT NULL,
  age_max INTEGER NOT NULL,
  reading_time_minutes INTEGER NOT NULL,
  difficulty TEXT,
  category TEXT,
  moral TEXT,
  lesson TEXT,
  status TEXT DEFAULT 'draft',
  featured BOOLEAN DEFAULT false,
  cover_image TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Story Sections
CREATE TABLE public.story_sections (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  story_id UUID REFERENCES public.stories(id) ON DELETE CASCADE NOT NULL,
  sequence INTEGER NOT NULL,
  text TEXT NOT NULL,
  image TEXT,
  audio_url TEXT,
  UNIQUE (story_id, sequence)
);

-- Story Questions
CREATE TABLE public.story_questions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  story_id UUID REFERENCES public.stories(id) ON DELETE CASCADE NOT NULL,
  question TEXT NOT NULL,
  type TEXT NOT NULL,
  options JSONB NOT NULL,
  correct_answer TEXT NOT NULL,
  explanation TEXT,
  age_min INTEGER,
  age_max INTEGER
);

-- Tags
CREATE TABLE public.tags (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL
);

-- Story Tags Relation
CREATE TABLE public.story_tag_relations (
  story_id UUID REFERENCES public.stories(id) ON DELETE CASCADE NOT NULL,
  tag_id UUID REFERENCES public.tags(id) ON DELETE CASCADE NOT NULL,
  PRIMARY KEY (story_id, tag_id)
);

-- Story Progress
CREATE TABLE public.story_progress (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  story_id UUID REFERENCES public.stories(id) ON DELETE CASCADE NOT NULL,
  status TEXT DEFAULT 'started',
  completed_at TIMESTAMPTZ,
  UNIQUE (user_id, story_id)
);

-- Story Favorites
CREATE TABLE public.story_favorites (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  story_id UUID REFERENCES public.stories(id) ON DELETE CASCADE NOT NULL,
  UNIQUE (user_id, story_id)
);

-- Badges
CREATE TABLE public.badges (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT
);

-- User Badges
CREATE TABLE public.user_badges (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  badge_id UUID REFERENCES public.badges(id) ON DELETE CASCADE NOT NULL,
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, badge_id)
);

-- AI Generations
CREATE TABLE public.ai_generations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  prompt_data JSONB NOT NULL,
  generated_content JSONB,
  status TEXT DEFAULT 'AI_DRAFT',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS setup
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_tag_relations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_generations ENABLE ROW LEVEL SECURITY;

-- User Policies
CREATE POLICY "Users can view their own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON public.users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.users FOR UPDATE USING (auth.uid() = id);

-- Story Policies (Public Read)
CREATE POLICY "Stories are readable by everyone if published" ON public.stories FOR SELECT USING (status = 'published');
CREATE POLICY "Story sections readable only for published stories" ON public.story_sections FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.stories s WHERE s.id = story_sections.story_id AND s.status = 'published'));
CREATE POLICY "Story questions readable only for published stories" ON public.story_questions FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.stories s WHERE s.id = story_questions.story_id AND s.status = 'published'));
CREATE POLICY "Tags are readable by everyone" ON public.tags FOR SELECT USING (true);
CREATE POLICY "Story tags are readable by everyone" ON public.story_tag_relations FOR SELECT USING (true);

-- Progress Policies
CREATE POLICY "Users can manage their progress" ON public.story_progress FOR ALL USING (auth.uid() = user_id);

-- Favorites Policies
CREATE POLICY "Users can manage their favorites" ON public.story_favorites FOR ALL USING (auth.uid() = user_id);

-- Badges
CREATE POLICY "Badges are public" ON public.badges FOR SELECT USING (true);
CREATE POLICY "Users can view their own badges" ON public.user_badges FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own badges" ON public.user_badges FOR INSERT WITH CHECK (auth.uid() = user_id);

-- AI Generations
CREATE POLICY "Users can view their own generations" ON public.ai_generations FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can create generations" ON public.ai_generations FOR INSERT WITH CHECK (user_id = auth.uid());

-- Auto-create a user profile whenever a new auth user signs up.
-- Removes the need to insert the profile from the client after signup.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.users (id)
  VALUES (NEW.id)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Realtime
alter publication supabase_realtime add table public.story_progress;
alter publication supabase_realtime add table public.users;
