-- ================================================================
-- Schema do projeto Carlos Lessa PT
-- Execute no SQL Editor do Supabase Dashboard
-- ================================================================

-- ─── Extensões ──────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ─── Tabela: profiles ───────────────────────────────────────
-- Criada automaticamente quando um usuário se registra via Auth
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null,
  full_name   text,
  avatar_url  text,
  created_at  timestamptz default now() not null
);

-- RLS
alter table public.profiles enable row level security;

create policy "Usuário vê seu próprio perfil"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Usuário atualiza seu próprio perfil"
  on public.profiles for update
  using (auth.uid() = id);

-- Trigger: cria perfil quando usuário se cadastra
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── Tabela: products ───────────────────────────────────────
create table if not exists public.products (
  id           uuid primary key default uuid_generate_v4(),
  name         text not null,
  description  text not null,
  price        integer not null,   -- centavos
  slug         text not null unique,
  type         text not null check (type in ('ebook', 'plan', 'combo')),
  file_url     text not null,      -- caminho no Supabase Storage
  cover_url    text,
  is_active    boolean default true not null,
  created_at   timestamptz default now() not null
);

-- Produtos são públicos para leitura
alter table public.products enable row level security;

create policy "Produtos ativos são públicos"
  on public.products for select
  using (is_active = true);

-- ─── Tabela: purchases ──────────────────────────────────────
create table if not exists public.purchases (
  id                uuid primary key default uuid_generate_v4(),
  user_id           uuid not null references public.profiles(id) on delete cascade,
  product_id        uuid not null references public.products(id),
  status            text not null default 'pending'
                      check (status in ('pending', 'approved', 'rejected', 'cancelled')),
  mp_payment_id     text,
  mp_preference_id  text,
  amount            integer not null,  -- centavos
  created_at        timestamptz default now() not null,
  updated_at        timestamptz default now() not null
);

-- RLS
alter table public.purchases enable row level security;

create policy "Usuário vê suas próprias compras"
  on public.purchases for select
  using (auth.uid() = user_id);

create policy "Service role pode tudo em purchases"
  on public.purchases for all
  using (auth.role() = 'service_role');

-- Trigger: atualiza updated_at automaticamente
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger purchases_updated_at
  before update on public.purchases
  for each row execute procedure public.set_updated_at();

-- ─── Storage Bucket ─────────────────────────────────────────
-- Execute separadamente no dashboard: Storage → New Bucket
-- Nome: "products" | Privado (não público)
-- Depois crie a policy abaixo:

/*
  Policy para download dos arquivos:
  Permite que o usuário baixe arquivos de produtos que comprou (status=approved)

  Vá em Storage → products → Policies → New policy → Custom e cole:

  (
    EXISTS (
      SELECT 1 FROM purchases p
      JOIN products pr ON pr.id = p.product_id
      WHERE p.user_id = auth.uid()
        AND p.status = 'approved'
        AND pr.file_url = name
    )
  )
*/

-- ─── Dados de exemplo ───────────────────────────────────────
insert into public.products (name, description, price, slug, type, file_url, is_active)
values
  (
    'Guia Completo de Hipertrofia',
    'Tudo que você precisa saber sobre treino para ganho de massa muscular. Periodização, exercícios, frequência e volume.',
    4700,
    'guia-hipertrofia',
    'ebook',
    'ebooks/guia-hipertrofia.pdf',
    true
  ),
  (
    'Protocolo 12 Semanas',
    'Planilha de treino completa com 12 semanas de periodização progressiva para iniciantes e intermediários.',
    9700,
    'protocolo-12-semanas',
    'plan',
    'planos/protocolo-12-semanas.xlsx',
    true
  ),
  (
    'Treino + Dieta Elite',
    'Plano de treino + guia de nutrição + calculadora de macros. O pacote completo para máximos resultados.',
    14700,
    'treino-dieta-elite',
    'combo',
    'combos/treino-dieta-elite.zip',
    true
  )
on conflict (slug) do nothing;
