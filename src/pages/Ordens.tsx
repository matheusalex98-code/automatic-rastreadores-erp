import { Link } from "react-router-dom";
import { Camera } from "lucide-react";
import { servicos, clientePorId } from "@/lib/dados";
import { Placa, StatusServicoTag, Titulo } from "@/components/ui";

export default function Ordens() {
  return (
    <>
      <Titulo sub="Cada serviço só é concluído com as fotos obrigatórias. A comissão do instalador é liberada nesse momento.">Serviços</Titulo>
      <div className="overflow-hidden rounded-2xl bg-white">
        <table className="w-full text-left">
          <thead className="border-b border-linha text-sm text-grafite">
            <tr>
              <th className="px-5 py-3 font-medium">Hora</th>
              <th className="px-3 py-3 font-medium">Serviço</th>
              <th className="hidden px-3 py-3 font-medium md:table-cell">Cliente e item</th>
              <th className="hidden px-3 py-3 font-medium lg:table-cell">Instalador</th>
              <th className="px-3 py-3 font-medium">Fotos</th>
              <th className="px-5 py-3 font-medium">Situação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-linha">
            {servicos.map((s) => {
              const c = clientePorId(s.clienteId);
              const env = s.fotos.filter((f) => f.enviadaAs).length;
              return (
                <tr key={s.id} className="hover:bg-neblina/60">
                  <td className="px-5 py-4 font-bold"><Link to={`/servicos/${s.id}`} className="hover:underline">{s.horario}</Link></td>
                  <td className="px-3 py-4"><span className="font-semibold">{s.tipo}</span><span className="block text-sm text-grafite">nº {s.numero}</span></td>
                  <td className="hidden px-3 py-4 md:table-cell">
                    <span className="flex items-center gap-3">
                      <span><span className="block">{c.nome}</span><span className="block text-sm text-grafite">{s.item}</span></span>
                      {s.placa && <Placa valor={s.placa} />}
                    </span>
                  </td>
                  <td className="hidden px-3 py-4 lg:table-cell">{s.instalador}</td>
                  <td className="px-3 py-4"><span className={`inline-flex items-center gap-1.5 text-sm ${env === 3 ? "text-emdia" : "text-grafite"}`}><Camera className="h-4 w-4" aria-hidden />{env} de 3</span></td>
                  <td className="px-5 py-4"><StatusServicoTag s={s.status} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
