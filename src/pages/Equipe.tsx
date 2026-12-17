import { Bloco, Iniciais, Titulo } from "@/components/ui";
import { instaladores, ponto, brl, COMISSAO_INSTALACAO } from "@/lib/dados";

export default function Equipe() {
  return (
    <>
      <Titulo sub={<>Comissão de {brl(COMISSAO_INSTALACAO)} por instalação concluída com fotos. O ponto é registrado pelo celular, com horário e localização.</>}>Equipe</Titulo>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          {instaladores.map((i) => {
            const total = i.instalacoesMes * COMISSAO_INSTALACAO;
            return (
              <Bloco key={i.nome} titulo={i.nome} acao={<span className="text-sm text-grafite">Instalador</span>}>
                <div className="flex items-center gap-4">
                  <Iniciais nome={i.nome} className="h-12 w-12 text-[15px]" />
                  <div>
                    <p className="wide text-[28px] font-bold leading-none">{brl(total)}</p>
                    <p className="mt-1 text-sm text-grafite">a pagar em dezembro, último acerto em {i.pagoAte}</p>
                  </div>
                </div>
                <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-neblina py-3"><dt className="text-[13px] text-grafite">Instalações</dt><dd className="text-[20px] font-bold">{i.instalacoesMes}</dd></div>
                  <div className="rounded-xl bg-neblina py-3"><dt className="text-[13px] text-grafite">Manutenções</dt><dd className="text-[20px] font-bold">{i.manutencoesMes}</dd></div>
                  <div className="rounded-xl bg-neblina py-3"><dt className="text-[13px] text-grafite">Fotos pendentes</dt><dd className="text-[20px] font-bold">{i.curto === "Rafael" ? 2 : 0}</dd></div>
                </dl>
                <button className="mt-5 w-full rounded-full border border-asfalto py-2.5 text-[15px] font-semibold hover:bg-asfalto hover:text-white">Fechar comissão do mês</button>
              </Bloco>
            );
          })}
        </div>

        <Bloco titulo={`Ponto de ${ponto.nome}`} className="lg:col-span-6" acao={<span className="text-sm text-grafite">Banco de horas <strong className="text-emdia">{ponto.bancoHoras}</strong></span>}>
          <table className="w-full text-left text-[15px]">
            <thead className="text-sm text-grafite">
              <tr className="border-b border-linha"><th className="py-2 font-medium">Dia</th><th className="py-2 font-medium">Entrada</th><th className="py-2 font-medium">Almoço</th><th className="py-2 font-medium">Saída</th><th className="py-2 text-right font-medium">Saldo</th></tr>
            </thead>
            <tbody className="divide-y divide-linha">
              {ponto.semana.map((d) => (
                <tr key={d.dia}>
                  <td className="py-3 font-semibold">{d.dia}</td>
                  <td className="py-3">{d.entrada}</td>
                  <td className="py-3">{d.almoco}</td>
                  <td className="py-3">{d.saida}</td>
                  <td className={`py-3 text-right font-medium ${d.saldo.startsWith("+") ? "text-emdia" : d.saldo.startsWith("−") ? "text-atraso" : "text-grafite"}`}>{d.saldo}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 rounded-xl bg-neblina p-4 text-sm text-grafite">O espelho mensal sai em PDF para a contabilidade. Antes de usar como ponto oficial, confirme com o contador as exigências do registro eletrônico.</p>
        </Bloco>
      </div>
    </>
  );
}
