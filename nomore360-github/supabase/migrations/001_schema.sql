create extension if not exists "uuid-ossp";

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  first_name text,
  last_name text,
  phone text,
  age integer,
  sex text,
  role text default 'user',
  plan_status text default 'free',
  stripe_customer_id text,
  created_at timestamptz default now()
);

create table if not exists onboarding_assessments (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), age integer, height text,
  current_weight numeric, goal_weight numeric, main_goal text, biggest_frustration text, previous_diets text,
  eating_pattern text, protein_confidence integer, water_intake text, cravings_frequency text,
  emotional_eating_frequency text, sleep_quality integer, stress_level integer, activity_level text,
  strength_training_frequency text, steps_per_day text, medical_conditions jsonb, medications text,
  glp1_status text, glp1_interest boolean, biggest_barrier text, motivation_level integer,
  confidence_level integer, preferred_coaching_style text, created_at timestamptz default now()
);

create table if not exists lifestyle_scores (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), overall_score integer,
  nutrition_score integer, movement_score integer, mindset_score integer, consistency_risk_score integer,
  metabolic_support_score integer, strengths jsonb, opportunities jsonb, recommended_plan text, ai_summary text,
  created_at timestamptz default now()
);

create table if not exists daily_plans (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), focus_text text, protein_goal text,
  water_goal text, movement_goal text, habit_goal text, mindset_prompt text, ai_tip text, date date,
  completed_tasks jsonb, created_at timestamptz default now()
);

create table if not exists habit_logs (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), habit_name text,
  completed boolean, date date, created_at timestamptz default now()
);

create table if not exists meal_logs (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), meal_type text,
  meal_description text, protein_grams numeric, hunger_level integer, fullness_level integer, cravings_level integer,
  photo_url text, notes text, created_at timestamptz default now()
);

create table if not exists wellness_logs (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), water_intake numeric, steps integer,
  workout_completed boolean, sleep_quality integer, stress_level integer, mood text, digestion_notes text,
  side_effect_notes text, date date, created_at timestamptz default now()
);

create table if not exists weekly_checkins (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), current_weight numeric,
  waist_measurement numeric, energy_level integer, hunger_level integer, cravings_level integer, sleep_quality integer,
  stress_level integer, protein_consistency integer, water_consistency integer, movement_completed text,
  strength_workouts_completed integer, steps_average integer, digestion_notes text, medication_tolerance_notes text,
  biggest_win text, biggest_challenge text, support_needed text, progress_photo_url text, ai_client_summary text,
  ai_coach_summary text, red_flags jsonb, created_at timestamptz default now()
);

create table if not exists ai_messages (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), role text, message text,
  ai_response text, category text, created_at timestamptz default now()
);

create table if not exists resources (
  id uuid primary key default uuid_generate_v4(), title text not null, description text, category text, type text,
  file_url text, external_url text, is_premium boolean default false, status text default 'published', created_at timestamptz default now()
);

create table if not exists support_requests (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), category text, subject text,
  message text, status text default 'open', admin_response text, created_at timestamptz default now(), updated_at timestamptz default now()
);

create table if not exists notifications (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), type text, title text,
  message text, read boolean default false, scheduled_for timestamptz, sent_at timestamptz, created_at timestamptz default now()
);

create table if not exists subscriptions (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), stripe_customer_id text,
  stripe_subscription_id text, plan_name text, status text, current_period_end timestamptz, created_at timestamptz default now()
);

create table if not exists purchases (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), stripe_checkout_session_id text,
  stripe_customer_id text, product_name text, amount numeric, status text, created_at timestamptz default now()
);

create table if not exists admin_notes (
  id uuid primary key default uuid_generate_v4(), user_id uuid references profiles(id), admin_id uuid references profiles(id), note text,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
alter table onboarding_assessments enable row level security;
alter table lifestyle_scores enable row level security;
alter table daily_plans enable row level security;
alter table habit_logs enable row level security;
alter table meal_logs enable row level security;
alter table wellness_logs enable row level security;
alter table weekly_checkins enable row level security;
alter table ai_messages enable row level security;
alter table resources enable row level security;
alter table support_requests enable row level security;
alter table notifications enable row level security;
alter table subscriptions enable row level security;
alter table purchases enable row level security;
alter table admin_notes enable row level security;

create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Published resources readable" on resources for select using (status = 'published');
create policy "Users own checkins" on weekly_checkins for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users own meals" on meal_logs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users own habits" on habit_logs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users own support" on support_requests for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles(id,email) values (new.id,new.email) on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
