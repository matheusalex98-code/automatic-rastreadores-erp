import { Routes, Route } from "react-router-dom";
import Shell from "@/components/Shell";
import Hoje from "@/pages/Hoje";
import Clientes from "@/pages/Clientes";
import Ordem from "@/pages/Ordem";
import Ordens from "@/pages/Ordens";
import Financeiro from "@/pages/Financeiro";
import Equipe from "@/pages/Equipe";
import Instalador from "@/pages/Instalador";

export default function App() {
  return (
    <Routes>
      <Route path="/instalador" element={<Instalador />} />
      <Route element={<Shell />}>
        <Route path="/" element={<Hoje />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/servicos" element={<Ordens />} />
        <Route path="/servicos/:id" element={<Ordem />} />
        <Route path="/financeiro" element={<Financeiro />} />
        <Route path="/equipe" element={<Equipe />} />
      </Route>
    </Routes>
  );
}
