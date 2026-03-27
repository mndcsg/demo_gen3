import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import LegalSections from "../components/LegalSections";

const sections = [
  { title: "Responsable del Tratamiento", content: "APX SF Soluciones Financieras, S.A. de C.V. es responsable del uso y proteccion de datos personales." },
  { title: "Datos que Recabamos", content: "Datos de identificacion, contacto, patrimoniales, financieros y laborales para evaluacion de servicios." },
  { title: "Finalidades", content: "Evaluacion de solicitudes, administracion de contratos, cumplimiento regulatorio y mejora de servicio." },
  { title: "Transferencias", content: "Se realizan solo cuando la ley lo permite o exige, bajo esquemas de confidencialidad y control." },
  { title: "Derechos ARCO", content: "El titular puede acceder, rectificar, cancelar u oponerse al tratamiento mediante solicitud formal." },
  { title: "Medidas de Seguridad", content: "Aplicamos controles tecnicos, administrativos y fisicos para proteger informacion personal." },
];

export default function PoliticaDePrivacidadPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Legal"
        title="Politica de"
        highlight="Privacidad"
        description="Documento emitido en cumplimiento de la LFPDPPP y normativa aplicable en Mexico."
      />
      <section className="mx-auto w-full max-w-site px-4 py-16">
        <LegalSections sections={sections} />
      </section>
    </Layout>
  );
}
