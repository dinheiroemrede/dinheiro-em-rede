-- ============================================================
-- Rede social de e-books de finanças — schema do Supabase
-- Cole este arquivo inteiro no SQL Editor do Supabase e rode.
-- ============================================================

create extension if not exists pgcrypto;

-- Perfis públicos (1 por usuário do Auth)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_]{3,24}$'),
  display_name text not null default '',
  bio text default '',
  is_team boolean not null default false,
  created_at timestamptz not null default now()
);

-- Posts do feed
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  content text not null check (char_length(content) between 1 and 1000),
  is_hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists posts_created_idx on public.posts (created_at desc);

-- Curtidas
create table if not exists public.likes (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

-- Comentários
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  content text not null check (char_length(content) between 1 and 500),
  created_at timestamptz not null default now()
);
create index if not exists comments_post_idx on public.comments (post_id, created_at);

-- Denúncias (moderação básica)
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  reason text not null default '',
  status text not null default 'aberta' check (status in ('aberta', 'resolvida')),
  created_at timestamptz not null default now(),
  unique (post_id, reporter_id)
);

-- Cria o perfil automaticamente quando alguém se cadastra.
-- O app envia username/display_name nos metadados do cadastro.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'username',
             'user_' || substr(replace(new.id::text, '-', ''), 1, 10)),
    coalesce(new.raw_user_meta_data ->> 'display_name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.profiles enable row level security;
alter table public.posts    enable row level security;
alter table public.likes    enable row level security;
alter table public.comments enable row level security;
alter table public.reports  enable row level security;

-- Perfis: leitura pública; cada um edita só o seu.
create policy "perfis leitura publica" on public.profiles
  for select using (true);
create policy "perfil edita o proprio" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Posts: leitura pública (exceto ocultos pela moderação);
-- criar/editar/apagar só os próprios.
create policy "posts leitura publica" on public.posts
  for select using (is_hidden = false or author_id = auth.uid());
create policy "post cria o proprio" on public.posts
  for insert with check (auth.uid() = author_id);
create policy "post edita o proprio" on public.posts
  for update using (auth.uid() = author_id) with check (auth.uid() = author_id);
create policy "post apaga o proprio" on public.posts
  for delete using (auth.uid() = author_id);

-- Curtidas: leitura pública; curtir/descurtir só por si.
create policy "curtidas leitura publica" on public.likes
  for select using (true);
create policy "curte por si" on public.likes
  for insert with check (auth.uid() = user_id);
create policy "descurte por si" on public.likes
  for delete using (auth.uid() = user_id);

-- Comentários: leitura pública; comentar/apagar só os próprios.
create policy "comentarios leitura publica" on public.comments
  for select using (true);
create policy "comenta por si" on public.comments
  for insert with check (auth.uid() = author_id);
create policy "apaga comentario proprio" on public.comments
  for delete using (auth.uid() = author_id);

-- Denúncias: só quem denunciou enxerga a própria denúncia.
-- (O dono do projeto vê todas pelo painel do Supabase.)
create policy "denuncia cria a propria" on public.reports
  for insert with check (auth.uid() = reporter_id);
create policy "denuncia ve a propria" on public.reports
  for select using (auth.uid() = reporter_id);
