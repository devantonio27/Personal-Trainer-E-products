-- ============================================================
--  SCHEMA — Carlos Lessa PT
--  Execute este arquivo no SQL Editor do Supabase
-- ============================================================

-- Habilitar extensão UUID
create extension if not exists "uuid-ossp";

-- ── Tabela: profiles ─────────────────────────────────────────
-- Espelha auth.users e guarda dados extras do cliente
create table if not exists profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null,
  full_name   text,
  created_at  timestamptz default now()
);

-- Trigger: cria perfil automaticamente quando usuário se registra
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ── Tabela: products ─────────────────────────────────────────
create table if not exists products (
  id           uuid primary key default uuid_generate_v4(),
  name         text not null,
  description  text,
  price        integer not null,   -- centavos
  type         text not null check (type in ('ebook', 'plan', 'combo')),
  file_url     text,               -- path no Supabase Storage
  active       boolean default true,
  created_at   timestamptz default now()
);

-- ── Tabela: purchases ────────────────────────────────────────
create table if not exists purchases (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid references profiles(id) on delete cascade,
  product_id      uuid references products(id),
  status          text not null default 'pending'
                    check (status in ('pending','approved','rejected','cancelled')),
  mp_payment_id   text,
  amount          integer not null,   -- centavos
  created_at      timestamptz default now()
);

-- ── RLS (Row Level Security) ──────────────────────────────────
alter table profiles  enable row level security;
alter table products  enable row level security;
alter table purchases enable row level security;

-- Profiles: usuário só vê o próprio perfil
create policy "profiles: own" on profiles
  for all using (auth.uid() = id);

-- Products: qualquer pessoa pode listar produtos ativos
create policy "products: public read" on products
  for select using (active = true);

-- Purchases: usuário só vê as próprias compras
create policy "purchases: own" on purchases
  for select using (auth.uid() = user_id);

-- Service role ignora RLS (usado no webhook do MP)

-- ── Dados de exemplo ─────────────────────────────────────────
insert into products (name, description, price, type) values
  ('Guia Completo de Hipertrofia',
   'Tudo que você precisa para ganho de massa muscular. Periodização, exercícios e volume.',
   4700, 'ebook'),
  ('Protocolo 12 Semanas',
   'Planilha completa com 12 semanas de periodização progressiva.',
   9700, 'plan'),
  ('Treino + Dieta Elite',
   'Plano de treino + guia de nutrição + calculadora de macros.',
   14700, 'combo')
on conflict do nothing;
