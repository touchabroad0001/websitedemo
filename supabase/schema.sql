-- Touch Abroad Educational Services — Leads Table Schema (Optional PostgreSQL / Supabase)
create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('consultation', 'enquiry', 'application', 'brochure')),
  full_name text not null,
  email text not null,
  phone text not null,
  education_level text,
  status_in_country text,
  interested_program text,
  preferred_intake text,
  preferred_slot text,
  message text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  landing_page text,
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
