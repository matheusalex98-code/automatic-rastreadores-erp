# Automatic Rastreadores | Sistema de gestão

Sistema de gestão da Automatic Rastreadores: serviços de instalação com fotos obrigatórias, clientes e itens rastreados, mensalidades pelo Asaas, comissão dos instaladores e ponto da equipe.

Stack: React + Vite + TypeScript + Tailwind (compatível com o Lovable), Supabase (banco, login, fotos e Edge Functions) e Asaas (cobranças).

## Rodar localmente

```bash
npm install
npm run dev
```

Sem as variáveis do Supabase, as telas usam os dados fictícios de `src/lib/dados.ts`.

Para ligar o banco, copie `.env.example` para `.env` e preencha a URL e a chave pública do projeto Supabase. As chaves secretas (Asaas, service role) ficam somente nos secrets das Edge Functions, nunca no front nem no repositório.

## Telas

| Rota | Para quem | O que mostra |
| --- | --- | --- |
| `/` | Dono e administrativo | Rota do dia, mensalidades que pedem atenção, comissões e ponto |
| `/servicos` e `/servicos/:id` | Dono e administrativo | Serviços, fotos obrigatórias, checklist e histórico |
| `/clientes` | Dono e administrativo | Clientes com todos os itens rastreados (carro, moto, caminhão, máquina, barco, jet-ski, pessoal) |
| `/financeiro` | Dono e administrativo | Resumo do mês, mensalidades por perfil (boleto ou WhatsApp) e régua de cobrança |
| `/equipe` | Dono | Comissões por instalador e espelho de ponto |
| `/instalador` | Instalador | Serviço atual, fotos pela câmera do celular e comissão do mês |

## Banco de dados

A estrutura está em `supabase/migrations/`. Regras que já ficam no próprio banco:

- O serviço só pode ser concluído com as 3 fotos obrigatórias.
- Ao concluir uma instalação, a comissão (R$ 100, em `regras_comissao`) é gerada sozinha.
- Instalador só enxerga os próprios serviços, fotos e comissões (RLS).
- Cada evento recebido do Asaas fica guardado em `asaas_eventos`, sem processar duas vezes o mesmo.

## Próximas etapas

1. Criar o projeto Supabase e aplicar a migração.
2. Login com os três perfis e troca dos dados fictícios pelas consultas reais.
3. Integração Asaas: cadastro do cliente, assinatura mensal, webhook de pagamento e régua de cobrança.
4. Importação das planilhas atuais.
5. Integração com o sistema de rastreamento, se ele tiver API.
