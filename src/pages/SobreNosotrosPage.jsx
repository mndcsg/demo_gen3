import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FeatureGrid from "../components/FeatureGrid";
const leaders = [
  { 
    icon: "ri-user-star-line", 
    title: "René Pineda Roa", 
    description: "Administrador Único y Representante Legal. Con más de 20 años de trayectoria en el sector financiero, lidera con visión estratégica, integridad y un profundo compromiso con la transparencia. Su experiencia abarca la dirección de instituciones financieras, la implementación de modelos de crédito responsable y la consolidación de equipos de alto desempeño, asegurando que cada decisión refleje los más altos estándares éticos y un enfoque centrado en el bienestar del cliente." 
  },
];
const blocks = [
  {
    icon: "ri-focus-3-line",
    title: "Mision",
    description: "Ofrecer soluciones de financiamiento responsables, claras y accesibles para familias mexicanas, brindando transparencia en cada proceso y acompañamiento personalizado que permita a nuestros clientes tomar decisiones financieras informadas y seguras.",
  },
  {
    icon: "ri-eye-2-line",
    title: "Vision",
    description: "Ser la empresa de financiamiento personal de mayor confianza en Mexico, reconocida por nuestra integridad, innovación constante y compromiso genuino con el bienestar financiero de cada familia que confía en nosotros.",
  },
  {
    icon: "ri-heart-2-line",
    title: "Proposito",
    description: "Impulsar una cultura financiera responsable con impacto positivo y sostenible, transformando la relación de las personas con el crédito a través de educación financiera, prácticas éticas y soluciones diseñadas para crecer junto a nuestras comunidades.",
  },
];
export default function SobreNosotrosPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Quienes Somos"
        title="Sobre"
        highlight="Nosotros"
        description="APX SF es una empresa financiera mexicana dedicada al otorgamiento de prestamos personales con responsabilidad y transparencia."
      />
      <section className="mx-auto w-full max-w-site px-4 py-16">
        <h2 className="font-display text-3xl font-bold text-brand-800">Mision, Vision y Proposito</h2>
        <div className="mt-7">
          <FeatureGrid items={blocks} />
        </div>
      </section>
      <section className="mx-auto w-full max-w-site px-4 py-16">
      <h2 className="font-display text-3xl font-bold text-brand-800">Un equipo con amplia experiencia en finanzas</h2>
      <div className="mt-7">
        <FeatureGrid items={leaders} />
        </div>
      </section>
    </Layout>
  );
}
