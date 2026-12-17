import { createClient } from "@supabase/supabase-js";

// URL e chave pública (publishable) do projeto. Essa chave é feita para ficar no front;
// quem protege os dados são as regras de RLS do banco. Chaves secretas nunca entram aqui.
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? "https://vxrcyjyheotbddiltwpq.supabase.co";
const key = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ?? "sb_publishable__197OwoAsnvLQuxg7JpjBQ_kgn3VKbV";

export const supabase = createClient(url, key);

// Enquanto o login não estiver ligado, as telas usam os dados fictícios de src/lib/dados.ts
export const usarDadosFicticios = true;
