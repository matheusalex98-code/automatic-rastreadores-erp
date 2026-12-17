import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Camera, CheckCircle2, MapPin, Navigation } from "lucide-react";
import { servicos, clientePorId, brl, COMISSAO_INSTALACAO } from "@/lib/dados";
import { Placa } from "@/components/ui";

/** Tela que o instalador usa no celular. Aqui as fotos já funcionam de verdade (ficam só no aparelho). */
export default function Instalador() {
  const s = servicos[2];
  const c = clientePorId(s.clienteId);
  const [fotos, setFotos] = useState<(string | null)[]>(s.fotos.map(() => null));
  const [concluido, setConcluido] = useState(false);
  const prontas = fotos.filter(Boolean).length;
  const meus = servicos.filter((x) => x.instalador === "Rafael");

  const escolher = (i: number, f?: File) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    setFotos((p) => p.map((v, j) => (j === i ? url : v)));
  };

  return (
    <div className="min-h-screen bg-asfalto md:grid md:place-items-center md:py-10">
      <Link to="/" className="fixed left-5 top-5 hidden items-center gap-2 text-sm text-white/70 hover:text-white md:inline-flex"><ArrowLeft className="h-4 w-4" aria-hidden />Voltar para a gestão</Link>

      <div className="mx-auto min-h-screen w-full max-w-[420px] bg-neblina md:min-h-0 md:overflow-hidden md:rounded-[36px] md:border-[10px] md:border-black">
        <header className="bg-white px-5 pb-5 pt-6">
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="" className="h-8 w-8" />
            <p className="leading-tight"><span className="block font-bold">Olá, Rafael</span><span className="block text-sm text-grafite">{meus.length} serviços hoje, {meus.filter((x) => x.status === "concluido").length} feito</span></p>
          </div>
          <div className="mt-5 rounded-2xl bg-asfalto p-4 text-white">
            <p className="text-sm text-white/60">Comissão de dezembro</p>
            <p className="wide text-[28px] font-bold">{brl((23 + (concluido ? 1 : 0)) * COMISSAO_INSTALACAO)}</p>
          </div>
        </header>

        <main className="space-y-4 p-5">
          <section className="rounded-2xl bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-marinho">Agora, desde {s.horario}</p>
                <h1 className="mt-0.5 text-[20px] font-bold leading-tight">{s.tipo} em {s.item}</h1>
                <p className="mt-1 text-[15px]">{c.nome}</p>
              </div>
              {s.placa && <Placa valor={s.placa} />}
            </div>
            <p className="mt-3 flex items-start gap-2 text-sm text-grafite"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{s.endereco}</p>
            <a href="#" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-marinho"><Navigation className="h-4 w-4" aria-hidden />Abrir no mapa</a>
          </section>

          <section className="rounded-2xl bg-white p-4">
            <h2 className="font-bold">Fotos obrigatórias</h2>
            <p className="mb-3 text-sm text-grafite">Toque para tirar a foto. Sem as {fotos.length}, o serviço não fecha.</p>
            <ul className="grid grid-cols-3 gap-2">
              {s.fotos.map((f, i) => (
                <li key={f.nome}>
                  <label className={`relative grid aspect-square cursor-pointer place-items-center overflow-hidden rounded-xl ${fotos[i] ? "" : "foto-vazia border border-dashed border-linha"}`}>
                    <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={(e) => escolher(i, e.target.files?.[0])} disabled={concluido} />
                    {fotos[i] ? (
                      <>
                        <img src={fotos[i]!} alt={f.nome} className="h-full w-full object-cover" />
                        <CheckCircle2 className="absolute right-1.5 top-1.5 h-5 w-5 text-white drop-shadow" aria-hidden />
                      </>
                    ) : (
                      <Camera className="h-6 w-6 text-grafite" aria-hidden />
                    )}
                  </label>
                  <p className="mt-1.5 text-[12px] leading-tight">{f.nome}</p>
                </li>
              ))}
            </ul>
          </section>

          <button
            disabled={prontas < fotos.length || concluido}
            onClick={() => setConcluido(true)}
            className="w-full rounded-full bg-marinho py-4 text-[16px] font-bold text-white transition-colors disabled:bg-linha disabled:text-grafite"
          >
            {concluido ? "Serviço concluído" : prontas < fotos.length ? `Falta${fotos.length - prontas > 1 ? "m" : ""} ${fotos.length - prontas} foto${fotos.length - prontas > 1 ? "s" : ""}` : "Concluir serviço"}
          </button>
          {concluido && <p className="text-center text-sm font-medium text-emdia" role="status">Concluído. {brl(COMISSAO_INSTALACAO)} somados à sua comissão.</p>}

          <section>
            <h2 className="mb-2 mt-2 font-bold">Próximos</h2>
            <ul className="space-y-2">
              {meus.filter((x) => x.status === "agendado").map((x) => (
                <li key={x.id} className="flex items-center justify-between rounded-xl bg-white p-3.5">
                  <span><span className="font-bold">{x.horario}</span> <span className="text-[15px]">{x.tipo}</span><span className="block text-sm text-grafite">{x.item}</span></span>
                  <span className="text-sm text-grafite">{clientePorId(x.clienteId).cidade}</span>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
