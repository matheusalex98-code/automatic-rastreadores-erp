-- Convites: a gestão cadastra o e-mail e o papel antes; quando a pessoa cria a conta, o perfil já nasce com o papel certo
create table convites (
  email text primary key check (email = lower(email)),
  nome text,
  papel papel not null,
  criado_em timestamptz not null default now()
);
alter table convites enable row level security;
create policy dono_tudo on convites for all using (meu_papel() = 'dono') with check (meu_papel() = 'dono');

create or replace function criar_perfil_novo_usuario() returns trigger
language plpgsql security definer set search_path = public as $$
declare c convites%rowtype;
begin
  select * into c from convites where email = lower(new.email);
  insert into perfis (id, nome, telefone, papel)
  values (
    new.id,
    coalesce(c.nome, new.raw_user_meta_data->>'nome', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'telefone',
    coalesce(c.papel, 'instalador')
  )
  on conflict (id) do nothing;
  return new;
end $$;
revoke execute on function public.criar_perfil_novo_usuario() from public, anon, authenticated;

insert into convites (email, nome, papel) values ('matheus.ribeiro@ibnegocios.com.br', 'Matheus Ribeiro', 'dono');
