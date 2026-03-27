import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FeatureGrid from "../components/FeatureGrid";
import { Link } from "react-router-dom";

const techItems = [
  {
    icon: "ri-shield-keyhole-line",
    title: "Seguridad de Datos de Alto Nivel",
    description: "Infraestructura con cifrado de extremo a extremo y protocolos de seguridad para proteger la informacion de clientes.",
  },
  {
    icon: "ri-cpu-line",
    title: "Analisis Inteligente de Solicitudes",
    description: "Modelos de evaluacion que combinan metodologias actuariales y analitica avanzada para decisiones mas precisas.",
  },
  {
    icon: "ri-smartphone-line",
    title: "Plataforma Digital Accesible",
    description: "Canal digital intuitivo para gestionar operaciones desde cualquier dispositivo de forma comoda y segura.",
  },
  {
    icon: "ri-cloud-line",
    title: "Infraestructura Robusta",
    description: "Arquitectura de alta disponibilidad para garantizar continuidad operativa e integridad de los datos.",
  },
  {
    icon: "ri-notification-3-line",
    title: "Comunicacion Digital Proactiva",
    description: "Notificaciones sobre estatus de operaciones, fechas relevantes y mensajes clave de seguimiento.",
  },
  {
    icon: "ri-lock-password-line",
    title: "Autenticacion Segura",
    description: "Verificacion de identidad y controles de acceso para resguardar cuentas y operaciones.",
  },
];

const trustPills = [
  { icon: "ri-secure-payment-line", label: "Transacciones 100% seguras" },
  { icon: "ri-24-hours-line", label: "Disponibilidad continua" },
  { icon: "ri-database-2-line", label: "Datos protegidos" },
  { icon: "ri-speed-up-line", label: "Procesos agiles" },
];

const complianceItems = [
  { icon: "ri-file-shield-2-line", title: "Cumplimiento LFPDPPP", text: "Cumplimiento con la normativa mexicana de proteccion de datos personales." },
  { icon: "ri-server-line", title: "Servidores y respaldo controlado", text: "Controles de almacenamiento, disponibilidad y continuidad para informacion critica." },
  { icon: "ri-eye-off-line", title: "Confidencialidad garantizada", text: "Informacion tratada bajo esquemas de acceso restringido y acuerdos de confidencialidad." },
  { icon: "ri-refresh-line", title: "Auditorias periodicas", text: "Revision continua de seguridad por equipos internos y externos." },
];

export default function TecnologiaPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Innovacion Responsable"
        title="Tecnologia al"
        highlight="Servicio del Cliente"
        description="En APX SF, la tecnologia es una herramienta para hacer el servicio financiero mas seguro, eficiente y transparente para cada cliente."
      />

      <section className="mx-auto w-full max-w-site px-4 py-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {trustPills.map((pill) => (
            <div key={pill.label} className="rounded-xl border border-brand-100 bg-white p-4 text-center">
              <i className={`${pill.icon} text-lg text-brand-600`} />
              <p className="mt-2 text-xs font-medium text-stone-600">{pill.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-site px-4 py-16">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">Capacidades Tecnologicas</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-brand-800">Pilares de Nuestra Plataforma Digital</h2>
        </div>
        <FeatureGrid items={techItems} />
      </section>

      <section className="bg-brand-50 py-16">
        <div className="mx-auto grid w-full max-w-site gap-10 px-4 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">Privacidad y Cumplimiento</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-brand-800">Su Privacidad es Nuestra Prioridad</h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              Nuestras operaciones digitales cumplen con la LFPDPPP y buenas practicas de ciberseguridad para proteger la informacion de nuestros clientes.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Contamos con un equipo especializado que audita y mejora continuamente controles, procesos y politicas de seguridad.
            </p>
         
          </div>
          <div className="space-y-3">
            {complianceItems.map((item) => (
              <article key={item.title} className="rounded-xl border border-brand-100 bg-white p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                    <i className={item.icon} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-brand-800">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">{item.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
