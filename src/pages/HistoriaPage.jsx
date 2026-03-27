import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

const history = [
  {
    year: "2010",
    title: "Fundacion de APX SF",
    icon: "ri-flag-line",
    description:
      "APX SF nace en Ciudad de Mexico con la mision de ofrecer financiamiento personal responsable, transparente y accesible.",
  },
  {
    year: "2012",
    title: "Expansion a zonas metropolitanas",
    icon: "ri-building-line",
    description:
      "Apertura de operaciones en Guadalajara y Monterrey, consolidando un crecimiento ordenado y sostenible.",
  },
  {
    year: "2017",
    title: "Lanzamiento de plataforma digital",
    icon: "ri-computer-line",
    description:
      "Se habilita la primera plataforma digital para gestionar operaciones con mayor seguridad y eficiencia.",
  },
  {
    year: "2021",
    title: "Cobertura nacional completa",
    icon: "ri-map-2-line",
    description:
      "Presencia en los 32 estados de Mexico y superacion de 100,000 clientes atendidos.",
  },
  {
    year: "2025",
    title: "Consolidacion y reconocimiento",
    icon: "ri-trophy-line",
    description:
      "APX SF es reconocida por su solidez operativa y su enfoque en buenas practicas financieras.",
  },
];

export default function HistoriaPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Trayectoria"
        title="Nuestra"
        highlight="Historia"
        description="Mas de quince anos construyendo confianza, solidez y compromiso con las familias mexicanas."
      />
      <section className="mx-auto w-full max-w-site px-4 py-16">
        <div className="relative">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-brand-200 md:left-1/2 md:-translate-x-1/2" />
          <div className="space-y-10">
            {history.map((item, index) => {
              const right = index % 2 === 1;
              return (
                <article key={item.year} className={`relative grid grid-cols-1 gap-5 md:grid-cols-2 ${right ? "md:[&>div:first-child]:order-2" : ""}`}>
                  <div className="pl-16 md:pl-0 md:pr-12">
                    <div className="rounded-xl border border-brand-100 bg-white p-6">
                      <span className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">{item.year}</span>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-brand-800">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:block" />

                  <div className="absolute left-0 top-5 z-10 md:left-1/2 md:-translate-x-1/2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-brand-50 bg-brand-600 text-white">
                      <i className={`${item.icon} text-base`} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-brand-900 py-14">
        <div className="mx-auto w-full max-w-site px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-brand-50">Mirando Hacia el Futuro</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-brand-100">
            Nuestro compromiso es seguir creciendo de manera responsable, innovando al servicio de nuestros clientes y contribuyendo al desarrollo economico de Mexico.
          </p>
        </div>
      </section>
    </Layout>
  );
}
