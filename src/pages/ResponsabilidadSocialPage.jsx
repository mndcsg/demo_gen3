import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FeatureGrid from "../components/FeatureGrid";

const programs = [
  { icon: "ri-book-open-line", title: "Educacion Financiera Comunitaria", description: "Talleres gratuitos para comunidades con menor acceso a servicios.", meta: "+15,000 beneficiarios" },
  { icon: "ri-user-heart-line", title: "Inclusion Financiera", description: "Programas para ampliar acceso a credito responsable.", meta: "+8,200 nuevos usuarios" },
  { icon: "ri-plant-line", title: "Compromiso Ambiental", description: "Digitalizacion de procesos y reduccion de huella operativa.", meta: "60% procesos digitalizados" },
  { icon: "ri-team-line", title: "Bienestar de Colaboradores", description: "Capacitacion y desarrollo para equipos de alto desempeno." },
  { icon: "ri-government-line", title: "Alianzas Institucionales", description: "Trabajo conjunto con organismos publicos y sociales." },
  { icon: "ri-heart-pulse-line", title: "Atencion en Emergencias", description: "Protocolos especiales de apoyo ante contingencias." },
];

export default function ResponsabilidadSocialPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Compromiso con Mexico"
        title="Responsabilidad"
        highlight="Social Empresarial"
        description="Integramos impacto social, inclusion y sostenibilidad en cada decision de negocio."
      />
      <section className="mx-auto w-full max-w-site px-4 py-16">
        <FeatureGrid items={programs} />
      </section>
    </Layout>
  );
}
