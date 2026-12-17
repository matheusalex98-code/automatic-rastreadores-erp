-- Automatic Rastreadores: estrutura inicial
-- Perfis: dono, administrativo, instalador


-- Perfis de acesso --------------------------------------------------------
create type papel as enum ('dono', 'administrativo', 'instalador');

create table perfis (
  id uuid primary key references auth.users on delete cascade,
  nome text not null,
  telefone text,
  papel papel not null default 'instalador',
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);

create or replace function meu_papel() returns papel
language sql stable security definer set search_path = public as $$
  select papel from perfis where id = auth.uid() and ativo
$$;

create or replace function e_gestao() returns boolean
language sql stable set search_path = public as $$ select meu_papel() in ('dono', 'administrativo') $$;

-- Todo usuário novo ganha um perfil (começa como instalador; a gestão muda o papel)
create or replace function criar_perfil_novo_usuario() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into perfis (id, nome, telefone)
  values (new.id, coalesce(new.raw_user_meta_data->>'nome', split_part(new.email, '@', 1)), new.raw_user_meta_data->>'telefone')
  on conflict (id) do nothing;
  return new;
end $$;

create trigger ao_criar_usuario after insert on auth.users
for each row execute function criar_perfil_novo_usuario();

-- Clientes e itens rastreados ---------------------------------------------
create type perfil_cobranca as enum ('boleto', 'whatsapp');
create type tipo_item as enum ('carro', 'moto', 'caminhao', 'maquina', 'barco', 'jetski', 'pessoal');

create table clientes (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  documento text,                    -- CPF ou CNPJ
  telefone text,
  email text,
  cidade text,
  endereco text,
  perfil_cobranca perfil_cobranca not null default 'boleto',
  mensalidade numeric(10,2) not null default 0,
  dia_vencimento smallint not null default 10 check (dia_vencimento between 1 and 28),
  asaas_cliente_id text unique,      -- id do cliente no Asaas (cus_...)
  asaas_assinatura_id text unique,   -- id da assinatura no Asaas (sub_...)
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);

create table itens_rastreados (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references clientes on delete cascade,
  tipo tipo_item not null,
  descricao text not null,           -- modelo, ex.: Onix LT 2021
  placa text,                        -- vazio para máquina, barco, pessoal
  identificacao text,                -- chassi, casco, série
  imei text unique,
  chip_numero text,
  chip_operadora text,
  ativo boolean not null default true,
  instalado_em date,
  criado_em timestamptz not null default now()
);

-- Serviços (instalação, manutenção, retirada) ------------------------------
create type tipo_servico as enum ('instalacao', 'manutencao', 'retirada');
create type status_servico as enum ('agendado', 'em_andamento', 'concluido', 'cancelado');

create table servicos (
  id uuid primary key default gen_random_uuid(),
  numero bigint generated always as identity unique,
  tipo tipo_servico not null,
  status status_servico not null default 'agendado',
  cliente_id uuid not null references clientes,
  item_id uuid references itens_rastreados,
  instalador_id uuid references perfis,
  agendado_para timestamptz not null,
  endereco text,
  chegada_em timestamptz,
  concluido_em timestamptz,
  observacoes text,
  criado_por uuid references perfis default auth.uid(),
  criado_em timestamptz not null default now()
);

create table servico_fotos (
  id uuid primary key default gen_random_uuid(),
  servico_id uuid not null references servicos on delete cascade,
  tipo text not null check (tipo in ('local_rastreador', 'painel', 'frente_placa', 'extra')),
  caminho text not null,             -- caminho no Storage (bucket servico-fotos)
  latitude double precision,
  longitude double precision,
  enviada_em timestamptz not null default now(),
  enviada_por uuid references perfis default auth.uid()
);

-- Regra: só conclui com as 3 fotos obrigatórias
create or replace function checar_fotos_obrigatorias() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.status = 'concluido' and old.status is distinct from 'concluido' then
    if (select count(distinct tipo) from servico_fotos
        where servico_id = new.id and tipo in ('local_rastreador','painel','frente_placa')) < 3 then
      raise exception 'Envie as 3 fotos obrigatórias antes de concluir o serviço';
    end if;
    new.concluido_em := coalesce(new.concluido_em, now());
  end if;
  return new;
end $$;

create trigger servicos_fotos_obrigatorias before update on servicos
for each row execute function checar_fotos_obrigatorias();

-- Comissões ---------------------------------------------------------------
create table regras_comissao (
  tipo tipo_servico primary key,
  valor numeric(10,2) not null
);
insert into regras_comissao values ('instalacao', 100), ('manutencao', 0), ('retirada', 0);

create table comissoes (
  id uuid primary key default gen_random_uuid(),
  servico_id uuid not null unique references servicos on delete cascade,
  instalador_id uuid not null references perfis,
  valor numeric(10,2) not null,
  competencia date not null,         -- primeiro dia do mês
  pago_em date,
  criado_em timestamptz not null default now()
);

-- Gera a comissão sozinha quando o serviço é concluído
create or replace function gerar_comissao() returns trigger
language plpgsql security definer set search_path = public as $$
declare v numeric;
begin
  if new.status = 'concluido' and old.status is distinct from 'concluido' and new.instalador_id is not null then
    select valor into v from regras_comissao where tipo = new.tipo;
    if coalesce(v, 0) > 0 then
      insert into comissoes (servico_id, instalador_id, valor, competencia)
      values (new.id, new.instalador_id, v, date_trunc('month', new.concluido_em)::date)
      on conflict (servico_id) do nothing;
    end if;
  end if;
  return new;
end $$;

create trigger servicos_gerar_comissao after update on servicos
for each row execute function gerar_comissao();

-- Financeiro (espelho do Asaas) ---------------------------------------------
create type status_cobranca as enum ('pendente', 'paga', 'atrasada', 'cancelada', 'estornada');

create table cobrancas (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references clientes,
  asaas_cobranca_id text unique,     -- pay_...
  valor numeric(10,2) not null,
  vencimento date not null,
  status status_cobranca not null default 'pendente',
  forma text,                        -- BOLETO, PIX, CREDIT_CARD
  link_pagamento text,
  pago_em date,
  valor_pago numeric(10,2),
  atualizado_em timestamptz not null default now()
);

-- Tudo que o Asaas manda pelo webhook fica guardado (rastreabilidade)
create table asaas_eventos (
  id text primary key,               -- id do evento enviado pelo Asaas (evita processar duas vezes)
  evento text not null,
  payload jsonb not null,
  processado_em timestamptz,
  recebido_em timestamptz not null default now()
);

create table contas_pagar (
  id uuid primary key default gen_random_uuid(),
  descricao text not null,
  categoria text,
  valor numeric(10,2) not null,
  vencimento date not null,
  pago_em date,
  criado_em timestamptz not null default now()
);

-- Ponto -------------------------------------------------------------------
create type tipo_batida as enum ('entrada', 'saida_almoco', 'volta_almoco', 'saida');

create table ponto_registros (
  id uuid primary key default gen_random_uuid(),
  perfil_id uuid not null references perfis default auth.uid(),
  tipo tipo_batida not null,
  registrado_em timestamptz not null default now(),
  latitude double precision,
  longitude double precision,
  ajustado_por uuid references perfis,
  motivo_ajuste text
);

-- Segurança por linha (RLS) ------------------------------------------------
alter table perfis enable row level security;
alter table clientes enable row level security;
alter table itens_rastreados enable row level security;
alter table servicos enable row level security;
alter table servico_fotos enable row level security;
alter table regras_comissao enable row level security;
alter table comissoes enable row level security;
alter table cobrancas enable row level security;
alter table asaas_eventos enable row level security;
alter table contas_pagar enable row level security;
alter table ponto_registros enable row level security;

-- Gestão (dono e administrativo) vê e mexe em tudo
create policy gestao_tudo on perfis for all using (e_gestao()) with check (e_gestao());
create policy gestao_tudo on clientes for all using (e_gestao()) with check (e_gestao());
create policy gestao_tudo on itens_rastreados for all using (e_gestao()) with check (e_gestao());
create policy gestao_tudo on servicos for all using (e_gestao()) with check (e_gestao());
create policy gestao_tudo on servico_fotos for all using (e_gestao()) with check (e_gestao());
create policy gestao_tudo on regras_comissao for all using (meu_papel() = 'dono') with check (meu_papel() = 'dono');
create policy gestao_le on regras_comissao for select using (e_gestao());
create policy gestao_tudo on comissoes for all using (e_gestao()) with check (e_gestao());
create policy gestao_tudo on cobrancas for all using (e_gestao()) with check (e_gestao());
create policy dono_le on asaas_eventos for select using (meu_papel() = 'dono');
create policy gestao_tudo on contas_pagar for all using (e_gestao()) with check (e_gestao());
create policy gestao_tudo on ponto_registros for all using (e_gestao()) with check (e_gestao());

-- Cada um vê o próprio perfil
create policy proprio_perfil on perfis for select using (id = auth.uid());

-- Instalador: só os próprios serviços, fotos e comissões
create policy instalador_servicos_le on servicos for select using (instalador_id = auth.uid());
create policy instalador_servicos_atualiza on servicos for update using (instalador_id = auth.uid()) with check (instalador_id = auth.uid());
create policy instalador_clientes_le on clientes for select using (
  exists (select 1 from servicos s where s.cliente_id = clientes.id and s.instalador_id = auth.uid()));
create policy instalador_itens_le on itens_rastreados for select using (
  exists (select 1 from servicos s where s.item_id = itens_rastreados.id and s.instalador_id = auth.uid()));
create policy instalador_fotos on servico_fotos for all using (
  exists (select 1 from servicos s where s.id = servico_fotos.servico_id and s.instalador_id = auth.uid()))
  with check (exists (select 1 from servicos s where s.id = servico_fotos.servico_id and s.instalador_id = auth.uid()));
create policy instalador_comissoes on comissoes for select using (instalador_id = auth.uid());

-- Ponto: cada um registra e vê o próprio
create policy proprio_ponto_le on ponto_registros for select using (perfil_id = auth.uid());
create policy proprio_ponto_registra on ponto_registros for insert with check (perfil_id = auth.uid() and ajustado_por is null);

-- Storage das fotos ---------------------------------------------------------
insert into storage.buckets (id, name, public) values ('servico-fotos', 'servico-fotos', false)
on conflict (id) do nothing;

create policy fotos_envio on storage.objects for insert to authenticated
  with check (bucket_id = 'servico-fotos');
create policy fotos_leitura on storage.objects for select to authenticated
  using (bucket_id = 'servico-fotos' and (e_gestao() or owner = auth.uid()));

-- Índices -----------------------------------------------------------------
create index on itens_rastreados (cliente_id);
create index on itens_rastreados (placa);
create index on servicos (agendado_para);
create index on servicos (instalador_id, status);
create index on cobrancas (cliente_id, vencimento);
create index on cobrancas (status);
create index on comissoes (instalador_id, competencia);
create index on ponto_registros (perfil_id, registrado_em);
