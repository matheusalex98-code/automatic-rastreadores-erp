-- Funções internas não ficam expostas na API
revoke execute on function public.criar_perfil_novo_usuario() from public, anon, authenticated;
revoke execute on function public.gerar_comissao() from public, anon, authenticated;
revoke execute on function public.checar_fotos_obrigatorias() from public, anon, authenticated;
revoke execute on function public.meu_papel() from public, anon;
revoke execute on function public.e_gestao() from public, anon;
-- meu_papel e e_gestao ficam para usuários logados: só devolvem o papel de quem está logado
grant execute on function public.meu_papel() to authenticated;
grant execute on function public.e_gestao() to authenticated;
