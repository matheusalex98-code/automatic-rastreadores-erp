import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Camera, CheckCircle2, Lock, MapPin, Phone } from "lucide-react";
import { servicos, clientePorId, brl, COMISSAO_INSTALACAO } from "@/lib/dados";
import { Bloco, Placa, StatusServicoTag } from "@/components/ui";

export default function Ordem() {
  const { id } = useParams();
  const s = servicos.find((x) => x.id === id) ?? servicos[2];
  const c = clientePorId(s.clienteId);
  const enviadas = s.fotos.filter((f) => f.enviadaAs).length;
  const completo = enviadas === s.fotos.length;
  const checklist = [
    { t: "Rastreador testado antes da instalação", ok: s.status !== "agendado" },
    { t: "Chip com sinal confirmado no sistema de rastreio", ok: s.status === "concluido" },
    { t: "Cliente conferiu a localização no aplicativo", ok: s.status === "concluido" },
    { t: "Assinatura do cliente", ok: s.status === "concluido" },
  ];

  return (
    <>
      <Link to="/servicos" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-grafite hover:text-asfalto"><ArrowLeft className="h-4 w-4" aria-hidden />Serviços</Link>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-2 text-grafite">Serviço nº {s.numero}, hoje às {s.horario}</p>
          <h1 className="wide text-[34px] font-extrabold leading-[1.05] tracking-tight sm:text-[44px]">{s.tipo} em {s.item}</h1>
          <div className="mt-3"><StatusServicoTag s={s.status} /></div>
        </div>
        {s.placa && <Placa valor={s.placa} grande />}
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <Bloco titulo="Fotos do serviço" acao={<span className="text-sm text-grafite">{enviadas} de {s.fotos.length} enviadas</span>}>
            <ul className="grid gap-3 sm:grid-cols-3">
              {s.fotos.map((f) => (
                <li key={f.nome}>
                  <div className={`relative grid aspect-[4/5] place-items-center overflow-hidden rounded-xl ${f.enviadaAs ? "bg-[linear-gradient(160deg,#3a4049,#22262B)]" : "foto-vazia border border-dashed border-linha"}`}>
                    {f.enviadaAs ? (
                      <>
                        <Camera className="h-8 w-8 text-white/30" aria-hidden />
                        <span className="absolute bottom-2 left-2 rounded-full bg-black/50 px-2 py-0.5 text-[12px] text-white">enviada {f.enviadaAs}</span>
                        <CheckCircle2 className="absolute right-2 top-2 h-5 w-5 text-white" aria-hidden />
                      </>
                    ) : (
                      <span className="flex flex-col items-center gap-2 text-sm text-grafite"><Camera className="h-7 w-7" aria-hidden />Aguardando</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-snug">{f.nome}</p>
                </li>
              ))}
            </ul>
            <div className={`mt-5 flex items-center gap-3 rounded-xl p-4 ${completo ? "bg-emdia/10 text-emdia" : "bg-neblina text-asfalto"}`}>
              {completo ? <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden /> : <Lock className="h-5 w-5 shrink-0 text-grafite" aria-hidden />}
              <p className="text-[15px]">
                {completo
                  ? <>Comissão de {brl(COMISSAO_INSTALACAO)} liberada para {s.instalador}.</>
                  : <>A comissão de {brl(COMISSAO_INSTALACAO)} de {s.instalador} é liberada quando as {s.fotos.length} fotos forem enviadas.</>}
              </p>
            </div>
          </Bloco>

          <Bloco titulo="Checklist">
            <ul className="space-y-3">
              {checklist.map((i) => (
                <li key={i.t} className="flex items-center gap-3">
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border ${i.ok ? "border-emdia bg-emdia text-white" : "border-linha"}`}>{i.ok && <CheckCircle2 className="h-4 w-4" aria-hidden />}</span>
                  <span className={i.ok ? "" : "text-grafite"}>{i.t}</span>
                </li>
              ))}
            </ul>
          </Bloco>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <Bloco titulo="Cliente">
            <p className="text-[17px] font-semibold">{c.nome}</p>
            <p className="mt-3 flex items-start gap-2 text-grafite"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{s.endereco}</p>
            <p className="mt-2 flex items-center gap-2 text-grafite"><Phone className="h-4 w-4" aria-hidden />{c.telefone}</p>
          </Bloco>
          <Bloco titulo="Histórico">
            <ol className="relative space-y-4 border-l-2 border-linha pl-5">
              <li><p className="font-medium">Serviço agendado</p><p className="text-sm text-grafite">ontem, 16:20, por Camila</p></li>
              {s.status !== "agendado" && <li><p className="font-medium">{s.instalador} chegou ao local</p><p className="text-sm text-grafite">hoje, {s.horario}</p></li>}
              {s.fotos.filter((f) => f.enviadaAs).map((f) => <li key={f.nome}><p className="font-medium">Foto enviada: {f.nome.toLowerCase()}</p><p className="text-sm text-grafite">hoje, {f.enviadaAs}</p></li>)}
              {s.status === "concluido" && <li><p className="font-medium text-emdia">Serviço concluído e assinatura do Asaas ativada</p><p className="text-sm text-grafite">hoje</p></li>}
            </ol>
          </Bloco>
        </div>
      </div>
    </>
  );
}
