import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FeatureGrid from "../components/FeatureGrid";

const values = [
  { icon: "ri-hand-heart-line", title: "Confianza", description: "Construimos relaciones de largo plazo con claridad y compromiso." },
  { icon: "ri-scales-3-line", title: "Integridad", description: "Tomamos decisiones bajo criterios eticos y regulatorios." },
  { icon: "ri-eye-line", title: "Transparencia", description: "Comunicamos condiciones simples, sin sorpresas." },
  { icon: "ri-community-line", title: "Responsabilidad Social", description: "Contribuimos al bienestar de comunidades mexicanas." },
];

const stats = [
  { title: "15+", description: "anos de trayectoria" },
  { title: "120K+", description: "clientes atendidos" },
  { title: "32", description: "estados de cobertura" },
  { title: "98%", description: "indice de satisfaccion" },
];

export default function HomePage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Soluciones Financieras para Mexico"
        title="Construyendo Confianza,"
        highlight="Impulsando Futuros"
        description="APX SF ofrece financiamiento personal responsable, con procesos claros y acompanamiento profesional en cada etapa."
        actions={[
          { to: "/servicios", label: "Conocer Nuestros Servicios" },
          { to: "/sobre-nosotros", label: "Sobre Nosotros", variant: "secondary" },
        ]}
      />

      <section className="mx-auto w-full max-w-site px-4 py-16">
        <h2 className="font-display text-3xl font-bold text-brand-800">Nuestros Valores</h2>
        <p className="mt-2 max-w-3xl text-sm text-stone-600">Los principios que guian nuestra cultura y nuestra forma de operar.</p>
        <div className="mt-7">
          <FeatureGrid items={values} columns="md:grid-cols-2 lg:grid-cols-4" />
        </div>
      </section>

      <section className="bg-brand-900 py-16 text-brand-50">
        <div className="mx-auto grid w-full max-w-site grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:grid-cols-4">
          {stats.map((item) => (
            <div key={item.title} className="rounded-2xl border border-brand-700 bg-brand-800/60 p-6 text-center shadow-sm">
              <p className="font2-display text-4xl font-bold tracking-tight text-brand-200">{item.title}</p>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-brand-100/90">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-site items-center justify-between gap-5 px-4 py-16">
        <div>
          <h3 className="font-display text-3xl font-bold text-brand-800">Conozca nuestros servicios</h3>
          <p className="mt-2 text-sm text-stone-600">Prestamos personales, asesoria y soluciones de pago flexible.</p>
        </div>
        <Link to="/servicios" className="whitespace-nowrap rounded-md bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
          Ver Servicios
        </Link>
      </section>
    </Layout>
  );
}
