import { useMemo, useState } from "react";
import { Search, Plus } from "lucide-react";
import { clientes, tipoNome, brl, resumoFinanceiro, type TipoItem } from "@/lib/dados";
import { Placa, PerfilCobranca, StatusPagamentoTag, TipoIcone, Titulo } from "@/components/ui";

const tipos: TipoItem[] = ["carro", "moto", "caminhao", "maquina", "barco", "jetski", "pessoal"];

export default function Clientes() {
  const [tipo, setTipo] = useState<TipoItem | "todos">("todos");
  const [busca, setBusca] = useState("");

  const lista = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return clientes.filter((c) =>
      (tipo === "todos" || c.itens.some((i) => i.tipo === tipo)) &&
      (!q || c.nome.toLowerCase().includes(q) || c.itens.some((i) => (i.placa ?? "").toLowerCase().includes(q) || i.descricao.toLowerCase().includes(q)))
    );
  }, [tipo, busca]);

  const contagem = (t: TipoItem) => clientes.reduce((n, c) => n + c.itens.filter((i) => i.tipo === t).length, 0);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Titulo sub={<>{resumoFinanceiro.clientesAtivos} clientes ativos com {resumoFinanceiro.itensRastreados} itens rastreados. Busque por nome, placa ou modelo.</>}>Clientes</Titulo>
        <button className="mb-8 inline-flex items-center gap-2 rounded-full bg-asfalto px-5 py-3 text-[15px] font-semibold text-white hover:bg-black">
          <Plus className="h-4 w-4" aria-hidden /> Novo cliente
        </button>
      </div>

      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center">
        <label className="relative flex-1 lg:max-w-sm">
          <span className="sr-only">Buscar cliente</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-grafite" aria-hidden />
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Nome, placa ou modelo" className="w-full rounded-full border border-linha bg-white py-3 pl-11 pr-4 text-[15px] outline-none focus:border-marinho" />
        </label>
        <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filtrar por tipo">
          <Filtro ativo={tipo === "todos"} onClick={() => setTipo("todos")}>Todos</Filtro>
          {tipos.map((t) => (
            <Filtro key={t} ativo={tipo === t} onClick={() => setTipo(t)}>
              <TipoIcone tipo={t} /> {tipoNome[t]} <span className="opacity-60">{contagem(t)}</span>
            </Filtro>
          ))}
        </div>
      </div>

      <ul className="space-y-2.5">
        {lista.map((c) => (
          <li key={c.id} className="rounded-2xl bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-start gap-x-6 gap-y-3">
              <div className="min-w-[220px] flex-1">
                <p className="text-[17px] font-bold">{c.nome}</p>
                <p className="mt-0.5 text-sm text-grafite">{c.cidade}, {c.telefone}, cliente desde {c.desde}</p>
              </div>
              <div className="w-[150px]"><PerfilCobranca perfil={c.perfil} /><p className="text-sm text-grafite">todo dia {c.vencimento}</p></div>
              <div className="w-[120px] text-right">
                <p className="font-semibold">{brl(c.mensalidade)}</p>
                <StatusPagamentoTag s={c.status} />
              </div>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.itens.map((i) => (
                <li key={i.imei} className="flex items-center gap-2.5 rounded-xl bg-neblina py-2 pl-3 pr-2.5">
                  <TipoIcone tipo={i.tipo} className="h-4 w-4 text-grafite" />
                  <span className="text-sm">{i.descricao}</span>
                  {i.placa ? <Placa valor={i.placa} /> : <span className="text-[12px] text-grafite">IMEI {i.imei}</span>}
                </li>
              ))}
            </ul>
          </li>
        ))}
        {lista.length === 0 && (
          <li className="rounded-2xl border border-dashed border-linha p-10 text-center text-grafite">Nenhum cliente encontrado. Confira a placa ou cadastre um novo cliente.</li>
        )}
      </ul>
    </>
  );
}

function Filtro({ ativo, onClick, children }: { ativo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button role="tab" aria-selected={ativo} onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${ativo ? "bg-asfalto text-white" : "bg-white text-asfalto hover:bg-linha"}`}>
      {children}
    </button>
  );
}
