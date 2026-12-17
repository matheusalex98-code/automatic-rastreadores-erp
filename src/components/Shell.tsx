import { NavLink, Outlet, Link } from "react-router-dom";
import { Route, Users, Wrench, Wallet, IdCard, Smartphone } from "lucide-react";

const nav = [
  { to: "/", label: "Hoje", icon: Route, end: true },
  { to: "/servicos", label: "Serviços", icon: Wrench },
  { to: "/clientes", label: "Clientes", icon: Users },
  { to: "/financeiro", label: "Financeiro", icon: Wallet },
  { to: "/equipe", label: "Equipe", icon: IdCard },
];

export default function Shell() {
  return (
    <div className="min-h-screen pb-24 md:pb-0">
      <header className="sticky top-0 z-20 border-b border-linha bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center gap-8 px-5 sm:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Automatic Rastreadores, início">
            <img src="/logo.png" alt="" className="h-9 w-9" />
            <span className="leading-none">
              <span className="wide block text-[19px] font-extrabold tracking-tight">Automatic</span>
              <span className="block text-[11px] text-grafite">Rastreadores</span>
            </span>
          </Link>

          <nav className="hidden h-full items-stretch gap-1 md:flex" aria-label="Principal">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  `relative flex items-center px-3.5 text-[15px] font-medium transition-colors ${
                    isActive ? "text-asfalto after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t after:bg-marinho" : "text-grafite hover:text-asfalto"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <Link to="/instalador" className="hidden items-center gap-2 rounded-full border border-linha px-3.5 py-2 text-sm font-medium hover:border-asfalto lg:inline-flex">
              <Smartphone className="h-4 w-4" aria-hidden /> Ver como instalador
            </Link>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-marinho text-[13px] font-semibold text-white" title="Gestor">G</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8 sm:py-10">
        <Outlet />
      </main>

      {/* Navegação inferior no celular */}
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-linha bg-white md:hidden" aria-label="Principal">
        <ul className="grid grid-cols-5">
          {nav.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} end={n.end} className={({ isActive }) => `flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${isActive ? "text-marinho" : "text-grafite"}`}>
                <n.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                {n.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
