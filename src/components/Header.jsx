import { Link, NavLink } from "react-router-dom";
import { theme } from "../theme";

const navItems = [
  ["/", "Portada"],
  ["/sobre-nosotros", "Quiénes Somos"],
  ["/historia", "Trayectoria"],
  ["/servicios", "Soluciones"],
  ["/tecnologia", "Innovación"],
  ["/educacion-financiera", "Capacitación"],
  ["/responsabilidad-social", "Compromiso Social"],
  ["/noticias", "Novedades"],
  ["/preguntas-frecuentes", "Consultas"],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-200 bg-brand-50/95 backdrop-blur">
      <nav className="flex h-20 w-full items-center justify-between gap-4 pl-0 pr-2">
        <Link to="/" className="flex min-w-0 flex-shrink items-center gap-3">
          <div className="h-12 w-12 flex-shrink-0 rounded-sm">
            <img src="./lo.png" alt="logo" className="h-12 w-12 object-contain" />
          </div>
          <span className="font-display whitespace-nowrap text-lg font-bold text-brand-800 sm:text-xl">
            {theme.company}
          </span>
        </Link>
        <div className="hidden items-center gap-1 xl:flex">
          {navItems.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium transition-colors ${isActive ? "text-brand-600" : "text-stone-700 hover:text-brand-600"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
