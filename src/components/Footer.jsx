import { Link } from "react-router-dom";
import { theme } from "../theme";

const groups = [
  {
    title: "Empresa",
    links: [
      ["/sobre-nosotros", "Sobre Nosotros"],
      ["/historia", "Nuestra Historia"],
      ["/equipo", "Equipo Directivo"],
      ["/responsabilidad-social", "Responsabilidad Social"],
    ],
  },
  {
    title: "Servicios",
    links: [
      ["/servicios", "Prestamos Personales"],
      ["/servicios", "Reestructuracion de Deuda"],
      ["/servicios", "Asesoria Financiera"],
      ["/servicios", "Soluciones de Pago"],
    ],
  },
  {
    title: "Recursos",
    links: [
      ["/educacion-financiera", "Educacion Financiera"],
      ["/tecnologia", "Tecnologia e Innovacion"],
      ["/noticias", "Noticias"],
      ["/preguntas-frecuentes", "Preguntas Frecuentes"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["/politica-de-privacidad", "Politica de Privacidad"],
      ["/terminos-y-condiciones", "Terminos y Condiciones"],
      
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-200 bg-brand-100">
      <div className="mx-auto grid w-full max-w-site gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
          <div className="w-12 h-12 flex items-center justify-center  rounded-sm group-hover:bg-[#3D8A6F] transition-colors">
              <img src="./lo.png" alt="logo" className="w-12 h-12 object-contain" />
            </div>
            <span className="font-display text-xl font-bold text-brand-800">{theme.company}</span>
          </div>
          <p className="max-w-sm text-sm text-stone-600">
            Soluciones financieras responsables y transparentes para Mexico. Comprometidos con la integridad y el bienestar de nuestros clientes.
          </p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-600">{group.title}</h4>
            <ul className="space-y-2">
              {group.links.map(([to, label]) => (
                <li key={`${group.title}-${label}`}>
                  <Link to={to} className="text-sm text-stone-600 transition-colors hover:text-brand-600">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-brand-200 py-4 text-center text-xs text-stone-500">
        © 2026 {theme.company} Soluciones Financieras, S.A. de C.V. - {theme.location}
      </div>
    </footer>
  );
}
