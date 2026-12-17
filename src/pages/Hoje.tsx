import { Link } from "react-router-dom";
import RotaDoDia from "@/components/RotaDoDia";
import { Bloco, Placa, PerfilCobranca, StatusPagamentoTag, Titulo, Iniciais } from "@/components/ui";
import { clientes, servicos, instaladores, ponto, brl, COMISSAO_INSTALACAO } from "@/lib/dados";

export default function Hoje() {
  const concluidos = servicos.filter((s) => s.status === "concluido").length;
  const semana = clientes.filter((c) => c.status !== "em_dia").sort((a, b) => (a.status === "atrasado" ? -1 : 1) - (b.status === "atrasado" ? -1 : 1));
  const aReceber = semana.reduce((t, c) => t + c.mensalidade, 0);
  const maxInst = Math.max(...instaladores.map((i) => i.instalacoesMes));

  return (
    <>
      <Titulo sub={<>{servicos.length} serviços na rota, {concluidos} já concluídos. {semana.length} mensalidades pedem atenção esta semana, somando {brl(aReceber)}.</>}>
        Quinta, 17 de dezembro
      </Titulo>

      <RotaDoDia />

      <div className="grid gap-6 lg:grid-cols-12">
        <Bloco
          titulo="Mensalidades que pedem atenção"
          className="lg:col-span-7"
          acao={<Link to="/financeiro" className="text-sm font-medium text-marinho hover:underline">Abrir financeiro</Link>}
        >
          <ul className="divide-y divide-linha">
            {semana.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{c.nome}</p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3"><PerfilCobranca perfil={c.perfil} /><span className="whitespace-nowrap text-sm text-grafite">vence dia {c.vencimento}</span></p>
                </div>
                {c.itens[0].placa && <span className="hidden sm:block"><Placa valor={c.itens[0].placa} /></span>}
                <div className="w-[104px] text-right">
                  <p className="font-semibold">{brl(c.mensalidade)}</p>
                  <StatusPagamentoTag s={c.status} />
                </div>
              </li>
            ))}
          </ul>
        </Bloco>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <Bloco titulo="Comissões de dezembro">
            <ul className="space-y-4">
              {instaladores.map((i) => (
                <li key={i.nome}>
                  <div className="flex items-center gap-3">
                    <Iniciais nome={i.nome} />
                    <div className="flex-1">
                      <p className="flex items-baseline justify-between font-semibold">
                        {i.nome}
                        <span>{brl(i.instalacoesMes * COMISSAO_INSTALACAO)}</span>
                      </p>
                      <p className="text-sm text-grafite">{i.instalacoesMes} instalações com fotos completas</p>
                    </div>
                  </div>
                  <div className="ml-11 mt-2 h-2 rounded-full bg-neblina">
                    <div className="h-2 rounded-full bg-marinho" style={{ width: `${(i.instalacoesMes / maxInst) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </Bloco>

          <Bloco titulo="Ponto de hoje" acao={<Link to="/equipe" className="text-sm font-medium text-marinho hover:underline">Ver espelho</Link>}>
            <p className="mb-3 text-sm text-grafite">{ponto.nome}, {ponto.cargo.toLowerCase()}</p>
            <ol className="grid grid-cols-4 gap-2">
              {ponto.hoje.map((b) => (
                <li key={b.tipo} className={`rounded-lg px-2 py-2.5 text-center ${b.previsto ? "border border-dashed border-linha" : "bg-asfalto text-white"}`}>
                  <span className="block text-[17px] font-bold">{b.hora}</span>
                  <span className={`block text-[11px] ${b.previsto ? "text-grafite" : "text-white/70"}`}>{b.tipo}</span>
                </li>
              ))}
            </ol>
          </Bloco>
        </div>
      </div>
    </>
  );
}
