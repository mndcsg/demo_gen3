import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import LegalSections from "../components/LegalSections";

const sections = [
  { title: "Objeto y Alcance", content: "Estos terminos regulan el acceso a la plataforma y la relacion general entre cliente y APX SF." },
  { title: "Requisitos", content: "El cliente debe ser mayor de edad, con capacidad legal y documentacion valida." },
  { title: "Evaluacion y Aprobacion", content: "Toda solicitud esta sujeta a analisis de riesgo interno; presentar solicitud no implica aprobacion." },
  { title: "Obligaciones del Cliente", content: "Entregar informacion veraz, cumplir pagos y mantener datos de contacto actualizados." },
  { title: "Propiedad Intelectual", content: "Los contenidos y activos de la plataforma son propiedad de APX SF y estan protegidos por ley." },
  { title: "Ley y Jurisdiccion", content: "El documento se rige por leyes mexicanas y jurisdiccion competente en Ciudad de Mexico." },
];

export default function TerminosYCondicionesPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Legal"
        title="Terminos y"
        highlight="Condiciones"
        description="Condiciones generales para el uso de la plataforma y servicios de APX SF."
      />
      <section className="mx-auto w-full max-w-site px-4 py-16">
        <LegalSections sections={sections} />
      </section>
    </Layout>
  );
}
