import { Link } from "react-router-dom";
import { servicos, agora, clientePorId } from "@/lib/dados";
import { corServico, Placa } from "./ui";

const INICIO = 8 * 60;
const FIM = 18 * 60;
const min = (h: string) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
const pos = (h: string) => ((min(h) - INICIO) / (FIM - INICIO)) * 100;

export default function RotaDoDia() {
  const horas = Array.from({ length: 11 }, (_, i) => 8 + i);

  return (
    <section aria-label="Rota do dia" className="mb-10">
      {/* Desktop: estrada horizontal com as paradas do dia */}
      <div className="relative hidden md:block">
        <div className="relative h-[300px]">
          {/* faixa */}
          <div className="asfalto-faixa absolute inset-x-0 top-1/2 h-14 -translate-y-1/2 rounded-full" />

          {/* trecho já percorrido */}
          <div
            className="absolute top-1/2 h-14 -translate-y-1/2 rounded-l-full bg-marinho/35"
            style={{ left: 0, width: `${pos(agora)}%` }}
            aria-hidden
          />

          {/* agora */}
          <div className="absolute top-[18%] bottom-[18%] w-px bg-marinho" style={{ left: `${pos(agora)}%` }} aria-hidden>
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-marinho px-2 py-0.5 text-[12px] font-semibold text-white">agora {agora}</span>
          </div>

          {servicos.map((s, i) => {
            const cima = i % 2 === 0;
            const cli = clientePorId(s.clienteId);
            return (
              <Link
                key={s.id}
                to={`/servicos/${s.id}`}
                className="group absolute top-1/2 -translate-x-1/2"
                style={{ left: `${pos(s.horario)}%` }}
                aria-label={`${s.horario}, ${s.tipo}, ${cli.nome}`}
              >
                <span
                  className={`relative z-10 block h-5 w-5 -translate-y-1/2 rounded-full border-[3px] border-white ${s.status === "em_andamento" ? "pulso" : ""}`}
                  style={{ background: corServico[s.status] }}
                />
                <span className={`absolute left-1/2 h-12 w-px -translate-x-1/2 bg-asfalto/20 ${cima ? "bottom-[22px]" : "top-[2px]"}`} aria-hidden />
                <span
                  className={`absolute left-1/2 w-[176px] -translate-x-1/2 rounded-xl border border-linha bg-white p-3 text-left shadow-[0_1px_0_#D9DCE0] transition-colors group-hover:border-asfalto ${
                    cima ? "bottom-[68px]" : "top-[48px]"
                  }`}
                >
                  <span className="flex items-baseline justify-between">
                    <span className="text-[15px] font-bold">{s.horario}</span>
                    <span className="text-[12px] text-grafite">{s.instalador}</span>
                  </span>
                  <span className="mt-0.5 block text-[13px] font-semibold" style={{ color: s.status === "agendado" ? "#22262B" : corServico[s.status] }}>{s.tipo}</span>
                  <span className="block truncate text-[13px] text-grafite">{s.item}</span>
                </span>
              </Link>
            );
          })}
        </div>
        <div className="relative mt-1 h-5 text-[12px] text-grafite" aria-hidden>
          {horas.map((h) => (
            <span key={h} className="absolute -translate-x-1/2" style={{ left: `${((h * 60 - INICIO) / (FIM - INICIO)) * 100}%` }}>{h}h</span>
          ))}
        </div>
      </div>

      {/* Celular: a mesma rota na vertical */}
      <ol className="relative md:hidden">
        <span className="absolute bottom-3 left-[13px] top-3 w-[6px] rounded-full bg-[#2B3036]" aria-hidden />
        {servicos.map((s) => {
          const cli = clientePorId(s.clienteId);
          return (
            <li key={s.id} className="relative mb-3 pl-10 last:mb-0">
              <span className={`absolute left-[7px] top-4 h-[18px] w-[18px] rounded-full border-[3px] border-white ${s.status === "em_andamento" ? "pulso" : ""}`} style={{ background: corServico[s.status] }} />
              <Link to={`/servicos/${s.id}`} className="block rounded-xl bg-white p-3.5">
                <span className="flex items-baseline justify-between">
                  <span className="text-[16px] font-bold">{s.horario} <span className="font-semibold" style={{ color: s.status === "agendado" ? "#22262B" : corServico[s.status] }}>{s.tipo}</span></span>
                  <span className="text-[13px] text-grafite">{s.instalador}</span>
                </span>
                <span className="mt-1 flex items-center justify-between gap-2">
                  <span className="truncate text-[14px] text-grafite">{cli.nome}, {s.item}</span>
                  {s.placa && <Placa valor={s.placa} />}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
