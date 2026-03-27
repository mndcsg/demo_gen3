import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import { Link } from "react-router-dom";

const services = [
  {
    icon: "ri-hand-coin-line",
    title: "Prestamos Personales",
    eyebrow: "Financiamiento a tu medida",
    description:
      "Soluciones de financiamiento personal disenadas para adaptarse a la necesidad y capacidad de pago de cada cliente, con condiciones claras desde el primer momento.",
    bullets: [
      "Evaluacion personalizada de cada caso",
      "Condiciones claras y documentadas",
      "Plazos adaptados a tu situacion",
      "Proceso de solicitud ordenado y profesional",
    ],
  },
  {
    icon: "ri-exchange-dollar-line",
    title: "Reestructuracion de Deuda",
    eyebrow: "Reorganiza tu carga financiera",
    description:
      "Asesoramos en la consolidacion y reestructuracion de obligaciones financieras para recuperar estabilidad economica.",
    bullets: [
      "Analisis integral de situacion financiera",
      "Propuestas de reestructura personalizadas",
      "Acompanamiento durante el proceso",
      "Seguimiento post-reestructuracion",
    ],
  },
  {
    icon: "ri-bar-chart-line",
    title: "Asesoria Financiera",
    eyebrow: "Conocimiento al servicio de tus decisiones",
    description:
      "Nuestro equipo acompana la toma de decisiones financieras informadas con analisis profesional y enfoque practico.",
    bullets: [
      "Consultoria con especialistas",
      "Diagnostico financiero personal",
      "Orientacion en planificacion",
      "Educacion financiera aplicada",
    ],
  },
  {
    icon: "ri-calendar-check-line",
    title: "Soluciones de Pago Flexible",
    eyebrow: "Pagos adaptados a tu realidad",
    description:
      "Disenamos esquemas de pago ajustados al flujo de ingresos del cliente para mantener estabilidad del hogar.",
    bullets: [
      "Calendarios de pago personalizados",
      "Multiples canales de pago",
      "Recordatorios automatizados",
      "Flexibilidad ante cambios de circunstancias",
    ],
  },
];

const processSteps = [
  {
    title: "Consulta Inicial",
    description: "Un asesor especializado conoce tu situacion y objetivos financieros.",
  },
  {
    title: "Evaluacion Personalizada",
    description: "Analizamos tu perfil con criterios objetivos para ofrecer la opcion adecuada.",
  },
  {
    title: "Propuesta Clara",
    description: "Recibes una propuesta detallada, comprensible y sin letra pequena.",
  },
  {
    title: "Formalizacion y Seguimiento",
    description: "Formalizamos la operacion y acompanamos todo el ciclo del servicio.",
  },
];

export default function ServiciosPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Lo que Ofrecemos"
        title="Servicios"
        highlight="Financieros Responsables"
        description="Cada servicio se disena para generar valor real, con procesos simples y acompanamiento profesional."
      />

      <section className="mx-auto w-full max-w-site space-y-8 px-4 py-16">
        {services.map((service, idx) => (
          <article
            key={service.title}
            className={`grid grid-cols-1 items-center gap-8 rounded-2xl border border-brand-100 bg-brand-50 p-8 lg:grid-cols-2 ${
              idx % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
            }`}
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <i className={`${service.icon} text-xl`} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{service.eyebrow}</p>
                  <h2 className="font-display text-2xl font-bold text-brand-800">{service.title}</h2>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-stone-600 md:text-base">{service.description}</p>
              
            </div>
            <ul className="space-y-3">
              {service.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 rounded-xl border border-brand-100 bg-white p-4">
                  <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <i className="ri-check-line text-xs" />
                  </span>
                  <span className="text-sm text-stone-700">{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="bg-brand-50 py-16">
        <div className="mx-auto w-full max-w-site px-4">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">Como Funciona</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-brand-800">El Proceso, Paso a Paso</h2>
            <p className="mt-3 text-sm text-stone-600">Disenamos un proceso claro para que sepas que esperar en cada etapa.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.title} className="rounded-xl border border-brand-100 bg-white p-6">
                <p className="font-display text-4xl font-bold text-brand-200">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-brand-800">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-site px-4 py-10">
        <div className="mx-auto flex max-w-3xl items-start gap-3 rounded-xl border border-brand-100 bg-brand-50 p-6">
          <i className="ri-information-line mt-0.5 text-xl text-brand-500" />
          <p className="text-xs leading-relaxed text-stone-600">
            <span className="font-semibold text-brand-800">Nota importante:</span> La aprobacion de cualquier solicitud esta sujeta a evaluacion individual. APX SF se
            reserva el derecho de aprobar o rechazar solicitudes segun criterios de analisis de riesgo establecidos.
          </p>
        </div>
      </section>
    </Layout>
  );
}
