import { Car, Bike, Truck, Tractor, Ship, Waves, User, FileText, MessageCircle } from "lucide-react";
import type { TipoItem, Perfil, StatusPagamento, StatusServico } from "@/lib/dados";

/** Placa no padrão Mercosul, em miniatura */
export function Placa({ valor, grande = false }: { valor: string; grande?: boolean }) {
  const fmt = valor.length === 7 ? `${valor.slice(0, 3)}${valor.slice(3)}` : valor;
  return (
    <span
      className={`inline-flex flex-col overflow-hidden rounded-[4px] border border-asfalto/70 bg-white leading-none ${grande ? "w-[132px]" : "w-[78px]"}`}
      aria-label={`Placa ${valor}`}
    >
      <span className={`bg-marinho text-center text-white ${grande ? "py-[3px] text-[9px]" : "py-[2px] text-[6px]"} tracking-[.2em]`}>BRASIL</span>
      <span className={`narrow text-center font-bold text-asfalto ${grande ? "py-1.5 text-[24px]" : "py-[3px] text-[14px]"} tracking-wide`}>{fmt}</span>
    </span>
  );
}

const icones: Record<TipoItem, typeof Car> = {
  carro: Car, moto: Bike, caminhao: Truck, maquina: Tractor, barco: Ship, jetski: Waves, pessoal: User,
};
export function TipoIcone({ tipo, className = "h-4 w-4" }: { tipo: TipoItem; className?: string }) {
  const I = icones[tipo];
  return <I className={className} strokeWidth={1.75} aria-hidden />;
}

export function PerfilCobranca({ perfil }: { perfil: Perfil }) {
  return perfil === "boleto" ? (
    <span className="inline-flex items-center gap-1.5 text-sm text-grafite"><FileText className="h-3.5 w-3.5" aria-hidden />Boleto Asaas</span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-sm text-grafite"><MessageCircle className="h-3.5 w-3.5" aria-hidden />WhatsApp</span>
  );
}

const statusPag: Record<StatusPagamento, { txt: string; cls: string }> = {
  em_dia: { txt: "Em dia", cls: "text-emdia bg-emdia/10" },
  a_vencer: { txt: "A vencer", cls: "text-avencer bg-avencer/10" },
  atrasado: { txt: "Em atraso", cls: "text-atraso bg-atraso/10" },
};
export function StatusPagamentoTag({ s }: { s: StatusPagamento }) {
  const v = statusPag[s];
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[13px] font-medium ${v.cls}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{v.txt}</span>;
}

export const corServico: Record<StatusServico, string> = {
  concluido: "#2E7D5B",
  em_andamento: "#1F3B70",
  agendado: "#9AA0A7",
};
const txtServico: Record<StatusServico, string> = { concluido: "Concluído", em_andamento: "Em andamento", agendado: "Agendado" };
export function StatusServicoTag({ s }: { s: StatusServico }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium" style={{ color: s === "agendado" ? "#6F757D" : corServico[s] }}>
      <span className="h-2 w-2 rounded-full" style={{ background: corServico[s] }} />
      {txtServico[s]}
    </span>
  );
}

export function Iniciais({ nome, className = "" }: { nome: string; className?: string }) {
  const ini = nome.split(" ").map((p) => p[0]).slice(0, 2).join("");
  return <span className={`inline-grid h-8 w-8 place-items-center rounded-full bg-asfalto text-[12px] font-semibold text-white ${className}`}>{ini}</span>;
}

export function Titulo({ children, sub }: { children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <header className="mb-8">
      <h1 className="wide text-[34px] font-extrabold leading-[1.05] tracking-tight sm:text-[44px]">{children}</h1>
      {sub && <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-grafite">{sub}</p>}
    </header>
  );
}

export function Bloco({ titulo, acao, children, className = "" }: { titulo: string; acao?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl bg-white p-5 sm:p-6 ${className}`}>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-[19px] font-bold">{titulo}</h2>
        {acao}
      </div>
      {children}
    </section>
  );
}
