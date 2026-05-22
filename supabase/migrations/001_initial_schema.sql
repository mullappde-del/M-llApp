-- MüllApp: initial schema (setup.md §9)
-- Roles: student, parent, teacher, school_admin, city_admin, super_admin

CREATE TYPE user_role AS ENUM (
  'student',
  'parent',
  'teacher',
  'school_admin',
  'city_admin',
  'super_admin'
);

CREATE TYPE credit_tx_type AS ENUM (
  'purchase',
  'spend',
  'refund',
  'bonus',
  'admin_adjust'
);

CREATE TYPE payment_platform AS ENUM ('ios', 'android', 'web');
CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed', 'refunded');
CREATE TYPE leaderboard_scope AS ENUM ('global', 'school', 'class');
CREATE TYPE points_source AS ENUM (
  'quiz_correct',
  'quiz_streak',
  'daily_task',
  'ai_feedback',
  'badge',
  'admin_adjust'
);

-- Extends auth.users
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  email TEXT,
  role user_role NOT NULL DEFAULT 'student',
  city TEXT,
  postal_code TEXT,
  school_id UUID,
  use_nickname_only BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  postal_code TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_school_fk
  FOREIGN KEY (school_id) REFERENCES public.schools(id) ON DELETE SET NULL;

CREATE TABLE public.classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  teacher_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.class_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (class_id, user_id)
);

CREATE TABLE public.waste_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  german_name TEXT NOT NULL,
  color TEXT NOT NULL,
  bin_hint TEXT,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.waste_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  image_url TEXT,
  correct_category_id UUID NOT NULL REFERENCES public.waste_categories(id),
  explanation TEXT NOT NULL,
  difficulty_level INT NOT NULL DEFAULT 1 CHECK (difficulty_level BETWEEN 1 AND 5),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.quiz_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  score INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.quiz_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES public.quiz_sessions(id) ON DELETE CASCADE,
  waste_item_id UUID NOT NULL REFERENCES public.waste_items(id),
  selected_category_id UUID NOT NULL REFERENCES public.waste_categories(id),
  is_correct BOOLEAN NOT NULL,
  points INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.user_points (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  points INT NOT NULL,
  source points_source NOT NULL,
  reference_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.leaderboards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scope leaderboard_scope NOT NULL,
  school_id UUID REFERENCES public.schools(id) ON DELETE CASCADE,
  class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
  period TEXT NOT NULL DEFAULT 'weekly',
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  total_points INT NOT NULL DEFAULT 0,
  rank INT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.credits (
  user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  balance INT NOT NULL DEFAULT 10 CHECK (balance >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.credit_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  amount INT NOT NULL,
  type credit_tx_type NOT NULL,
  reason TEXT,
  payment_id UUID,
  ai_scan_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.ai_scans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  image_url TEXT,
  store_image BOOLEAN NOT NULL DEFAULT false,
  detected_item TEXT,
  predicted_category_id UUID REFERENCES public.waste_categories(id),
  confidence NUMERIC(4, 3),
  explanation TEXT,
  needs_user_check BOOLEAN NOT NULL DEFAULT true,
  credit_cost INT NOT NULL DEFAULT 1,
  city TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.credit_transactions
  ADD CONSTRAINT credit_tx_ai_scan_fk
  FOREIGN KEY (ai_scan_id) REFERENCES public.ai_scans(id) ON DELETE SET NULL;

CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  platform payment_platform NOT NULL,
  product_id TEXT NOT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'EUR',
  status payment_status NOT NULL DEFAULT 'pending',
  transaction_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.credit_transactions
  ADD CONSTRAINT credit_tx_payment_fk
  FOREIGN KEY (payment_id) REFERENCES public.payments(id) ON DELETE SET NULL;

-- New user: profile + 10 free credits
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'student')
  );
  INSERT INTO public.credits (user_id, balance) VALUES (NEW.id, 10);
  INSERT INTO public.credit_transactions (user_id, amount, type, reason)
  VALUES (NEW.id, 10, 'bonus', 'signup_bonus');
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.waste_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.waste_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaderboards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY profiles_select_own ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY profiles_update_own ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY waste_categories_read ON public.waste_categories FOR SELECT TO authenticated USING (true);
CREATE POLICY waste_items_read ON public.waste_items FOR SELECT TO authenticated USING (is_active = true);

CREATE POLICY quiz_sessions_own ON public.quiz_sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY quiz_answers_via_session ON public.quiz_answers FOR ALL
  USING (EXISTS (SELECT 1 FROM public.quiz_sessions s WHERE s.id = session_id AND s.user_id = auth.uid()));

CREATE POLICY credits_own ON public.credits FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY credit_tx_own ON public.credit_transactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY ai_scans_own ON public.ai_scans FOR ALL USING (auth.uid() = user_id);
CREATE POLICY user_points_own ON public.user_points FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY leaderboards_read ON public.leaderboards FOR SELECT TO authenticated USING (true);

CREATE POLICY schools_read ON public.schools FOR SELECT TO authenticated USING (true);
CREATE POLICY classes_read ON public.classes FOR SELECT TO authenticated USING (true);
CREATE POLICY class_members_read ON public.class_members FOR SELECT TO authenticated USING (true);
