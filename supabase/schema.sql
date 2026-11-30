-- =====================================================================
-- CLARIV — schéma de base de données Supabase
-- À exécuter une seule fois : Supabase > SQL Editor > New query > coller > Run
-- =====================================================================

-- ---------- Profils (1 par utilisateur connecté) ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text default '',
  phone text default '',
  answers jsonb not null default '{}'::jsonb,   -- réponses au questionnaire /form
  interests text[] not null default '{}',        -- parcours qui l'intéressent
  plan text not null default 'free',             -- 'free' ou 'premium' (Stripe plus tard)
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- Progression par leçon ----------
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  track_id text not null,
  lesson_id text not null,
  status text not null default 'in_progress' check (status in ('in_progress','completed')),
  quiz_score int,                               -- score en %
  notes text,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, track_id, lesson_id)
);

-- ---------- Prospects du questionnaire /form ----------
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text,
  email text not null,
  phone text,
  answers jsonb not null default '{}'::jsonb,
  source text default 'form'
);

-- ---------- Messages envoyés depuis la page Aide ----------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  email text,
  name text,
  subject text not null,
  message text not null,
  status text not null default 'nouveau' check (status in ('nouveau','lu','traité'))
);

-- ---------- Fonction : l'utilisateur courant est-il admin ? ----------
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

-- ---------- Création automatique du profil à l'inscription ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, phone, answers, interests)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    coalesce(new.raw_user_meta_data->'answers', '{}'::jsonb),
    coalesce(array(select jsonb_array_elements_text(new.raw_user_meta_data->'interests')), '{}')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Sécurité (Row Level Security) ----------
alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.leads enable row level security;
alter table public.contact_messages enable row level security;

-- Profils : chacun voit / modifie le sien, l'admin voit tout
drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());
-- un utilisateur ne peut PAS se donner les droits admin ni changer son abonnement
revoke update on public.profiles from authenticated;
grant update (full_name, phone, answers, interests) on public.profiles to authenticated;

-- Progression : chacun gère la sienne, l'admin peut tout lire
drop policy if exists "progress_select" on public.lesson_progress;
create policy "progress_select" on public.lesson_progress for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
drop policy if exists "progress_insert" on public.lesson_progress;
create policy "progress_insert" on public.lesson_progress for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists "progress_update" on public.lesson_progress;
create policy "progress_update" on public.lesson_progress for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Prospects : n'importe quel visiteur peut en ajouter, seul l'admin peut les lire
drop policy if exists "leads_insert" on public.leads;
create policy "leads_insert" on public.leads for insert to anon, authenticated with check (true);
drop policy if exists "leads_select_admin" on public.leads;
create policy "leads_select_admin" on public.leads for select to authenticated using (public.is_admin());

-- Messages : l'utilisateur connecté envoie les siens, l'admin lit et change le statut
drop policy if exists "messages_insert" on public.contact_messages;
create policy "messages_insert" on public.contact_messages for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists "messages_select" on public.contact_messages;
create policy "messages_select" on public.contact_messages for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
drop policy if exists "messages_update_admin" on public.contact_messages;
create policy "messages_update_admin" on public.contact_messages for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create index if not exists leads_created_idx on public.leads (created_at desc);
create index if not exists messages_created_idx on public.contact_messages (created_at desc);

-- =====================================================================
-- APRÈS avoir créé VOTRE compte sur le site, donnez-vous les droits admin :
--   update public.profiles set is_admin = true where email = 'votre@email.com';
-- =====================================================================
