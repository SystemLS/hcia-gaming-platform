-- Supabase Schema for HCIA-Datacom Academy

-- 1. Profiles Table (Extends Supabase Auth users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'teacher')),
  display_name TEXT,
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  streak INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Row Level Security (RLS) for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Trigger to create a profile automatically when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, role)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', 'student');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 2. Modules Table
CREATE TABLE public.modules (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  color TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Modules are viewable by everyone." ON public.modules FOR SELECT USING (true);
CREATE POLICY "Only teachers can modify modules." ON public.modules FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher')
);

-- 3. Labs Table
CREATE TABLE public.labs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  module_id UUID REFERENCES public.modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  theory_content TEXT,
  xp_reward INTEGER DEFAULT 50,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
ALTER TABLE public.labs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Labs are viewable by everyone." ON public.labs FOR SELECT USING (true);
CREATE POLICY "Only teachers can modify labs." ON public.labs FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher')
);

-- 4. Lab Steps Table (Commands for Terminal)
CREATE TABLE public.lab_steps (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  lab_id UUID REFERENCES public.labs(id) ON DELETE CASCADE,
  instruction TEXT NOT NULL,
  expected_command TEXT NOT NULL,
  hint TEXT,
  output_text TEXT,
  order_index INTEGER DEFAULT 0
);
ALTER TABLE public.lab_steps ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Lab steps are viewable by everyone." ON public.lab_steps FOR SELECT USING (true);
CREATE POLICY "Only teachers can modify lab steps." ON public.lab_steps FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher')
);

-- 5. Quizzes Table
CREATE TABLE public.quizzes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  module_id UUID REFERENCES public.modules(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  category TEXT,
  explanation TEXT,
  order_index INTEGER DEFAULT 0
);
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Quizzes are viewable by everyone." ON public.quizzes FOR SELECT USING (true);
CREATE POLICY "Only teachers can modify quizzes." ON public.quizzes FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher')
);

-- 6. Quiz Options Table
CREATE TABLE public.quiz_options (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  quiz_id UUID REFERENCES public.quizzes(id) ON DELETE CASCADE,
  option_text TEXT NOT NULL,
  is_correct BOOLEAN DEFAULT false
);
ALTER TABLE public.quiz_options ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Quiz options are viewable by everyone." ON public.quiz_options FOR SELECT USING (true);
CREATE POLICY "Only teachers can modify quiz options." ON public.quiz_options FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher')
);

-- 7. Progression Tables (User Progress)
CREATE TABLE public.user_labs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  lab_id UUID REFERENCES public.labs(id) ON DELETE CASCADE,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  hints_used INTEGER DEFAULT 0,
  time_taken_seconds INTEGER DEFAULT 0,
  UNIQUE(user_id, lab_id)
);
ALTER TABLE public.user_labs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own lab progress" ON public.user_labs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Teachers view all lab progress" ON public.user_labs FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher')
);
CREATE POLICY "Users insert own lab progress" ON public.user_labs FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.user_quizzes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  module_id UUID REFERENCES public.modules(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  UNIQUE(user_id, module_id)
);
ALTER TABLE public.user_quizzes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own quiz progress" ON public.user_quizzes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Teachers view all quiz progress" ON public.user_quizzes FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher')
);
CREATE POLICY "Users insert own quiz progress" ON public.user_quizzes FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Dummy Data for initial testing
INSERT INTO public.modules (id, title, description, icon, color, order_index) VALUES
('b3016a65-8b20-4107-94d0-43edb10ff56a', 'VRP & Configurações Básicas', 'Aprende os fundamentos do sistema VRP.', '🖥️', '#e74c3c', 1);

INSERT INTO public.labs (id, module_id, title, theory_content, xp_reward, order_index) VALUES
('5dc7a28e-5b12-4cf4-91b6-9bbbcbe3f92d', 'b3016a65-8b20-4107-94d0-43edb10ff56a', 'Introdução ao VRP', '<h3>O que é o VRP?</h3><p>O Versatile Routing Platform...</p>', 100, 1);

INSERT INTO public.lab_steps (lab_id, instruction, expected_command, hint, output_text, order_index) VALUES
('5dc7a28e-5b12-4cf4-91b6-9bbbcbe3f92d', 'Entra na System View', 'system-view', 'Usa o comando que muda para a vista de sistema', 'Enter system view, return user view with Ctrl+Z.\n[Huawei]', 1),
('5dc7a28e-5b12-4cf4-91b6-9bbbcbe3f92d', 'Muda o nome do router para R1', 'sysname R1', 'Usa sysname seguido do nome', '[R1]', 2);
