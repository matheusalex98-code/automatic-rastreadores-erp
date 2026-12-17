import { useState } from "react";
import { Zap } from "lucide-react";
import { clientes, resumoFinanceiro, brl, type Perfil } from "@/lib/dados";
import { Bloco, PerfilCobranca, StatusPagamentoTag, Titulo } from "@/components/ui";

const regua = [
  { quando: "3 dias antes", oque: "Lembrete com o link do boleto e o Pix", canal: "WhatsApp e e-mail" },
  { quando: "No vencimento", oque: "Aviso de que a mensalidade vence hoje", canal: "WhatsApp" },
  { quando: "3 dias depois", oque: "Cobrança com o valor atualizado", canal: "WhatsApp" },
  { quando: "10 dias depois", oque: "Aviso de suspensão do rastreamento", canal: "WhatsApp e ligação da equipe" },
];

export default function Financeiro() {
  const [perfil, setPerfil] = useState<Perfil | "todos">("todos");
  const lista = clientes.filter((c) => perfil === "todos" || c.perfil === perfil);

  return (
    <>
      <Titulo sub="Mensalidades geradas e conferidas pelo Asaas. Quando o cliente paga, a baixa aparece aqui sozinha.">Financeiro de dezembro</Titulo>

      <dl className="mb-8 grid grid-cols-2 gap-y-6 rounded-2xl bg-asfalto p-6 text-white sm:grid-cols-4 sm:divide-x sm:divide-white/15">
        <Valor rotulo="Recebido no mês" valor={brl(resumoFinanceiro.recebidoMes)} />
        <Valor rotulo="A receber até dia 31" valor={brl(resumoFinanceiro.aReceber)} />
        <Valor rotulo="Em atraso" valor={brl(resumoFinanceiro.emAtraso)} destaque />
        <Valor rotulo="Clientes ativos" valor={String(resumoFinanceiro.clientesAtivos)} />
      </dl>

      <div className="grid gap-6 lg:grid-cols-12">
        <Bloco titulo="Mensalidades" className="lg:col-span-7"
          acao={
            <div className="flex gap-1 rounded-full bg-neblina p-1 text-sm" role="tablist" aria-label="Perfil de cobrança">
              {(["todos", "boleto", "whatsapp"] as const).map((p) => (
                <button key={p} role="tab" aria-selected={perfil === p} onClick={() => setPerfil(p)}
                  className={`rounded-full px-3 py-1 font-medium ${perfil === p ? "bg-white shadow-sm" : "text-grafite"}`}>
                  {p === "todos" ? "Todos" : p === "boleto" ? "Boleto" : "WhatsApp"}
                </button>
              ))}
            </div>
          }>
          <ul className="divide-y divide-linha">
            {lista.map((c) => (
              <li key={c.id} className="flex items-center gap-4 py-3.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{c.nome}</p>
                  <p className="flex items-center gap-3"><PerfilCobranca perfil={c.perfil} /><span className="text-sm text-grafite">dia {c.vencimento}</span></p>
                </div>
                <p className="w-[92px] text-right font-semibold">{brl(c.mensalidade)}</p>
                <div className="w-[96px] text-right"><StatusPagamentoTag s={c.status} /></div>
              </li>
            ))}
          </ul>
        </Bloco>

        <Bloco titulo="Régua de cobrança" className="lg:col-span-5"
          acao={<span className="inline-flex items-center gap-1 text-sm font-medium text-marinho"><Zap className="h-3.5 w-3.5" aria-hidden />Automática</span>}>
          <p className="mb-5 text-[15px] text-grafite">O que o sistema faz sozinho com cada mensalidade, sem ninguém precisar mandar mensagem.</p>
          <ol className="relative space-y-5 border-l-2 border-marinho/25 pl-6">
            {regua.map((r) => (
              <li key={r.quando} className="relative">
                <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-white bg-marinho" aria-hidden />
                <p className="font-bold">{r.quando}</p>
                <p className="text-[15px]">{r.oque}</p>
                <p className="text-sm text-grafite">{r.canal}</p>
              </li>
            ))}
          </ol>
        </Bloco>
      </div>
    </>
  );
}

function Valor({ rotulo, valor, destaque }: { rotulo: string; valor: string; destaque?: boolean }) {
  return (
    <div className="sm:px-6 sm:first:pl-0">
      <dt className="text-sm text-white/60">{rotulo}</dt>
      <dd className={`wide mt-1 text-[22px] font-bold sm:text-[26px] ${destaque ? "text-[#F2A08F]" : ""}`}>{valor}</dd>
    </div>
  );
}
