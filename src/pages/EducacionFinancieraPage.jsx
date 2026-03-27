import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FeatureGrid from "../components/FeatureGrid";
import FaqList from "../components/FaqList";
import { Link } from "react-router-dom";

const resources = [
  { icon: "ri-wallet-3-line", title: "Como elaborar un presupuesto familiar efectivo", description: "Aprende a organizar ingresos y gastos para tomar control de tus finanzas.", meta: "Presupuesto" },
  { icon: "ri-bank-card-line", title: "Entendiendo el buro de credito", description: "Que informacion contiene tu historial y como afecta tu acceso a financiamiento.", meta: "Credito" },
  { icon: "ri-piggy-bank-line", title: "Estrategias practicas de ahorro", description: "Metodos para construir fondo de emergencia y cumplir metas de mediano plazo.", meta: "Ahorro" },
  { icon: "ri-scales-3-line", title: "Como gestionar responsablemente una deuda", description: "Guia para administrar obligaciones sin comprometer la estabilidad del hogar.", meta: "Deuda" },
  { icon: "ri-line-chart-line", title: "Planificacion financiera a largo plazo", description: "Primeros pasos para definir objetivos realistas y sostenibles.", meta: "Planificacion" },
  { icon: "ri-question-line", title: "Glosario financiero basico", description: "Terminos esenciales explicados de forma clara y accesible para todos.", meta: "Basicos" },
];

const faqPreview = [
  { 
    question: "Que documentos se requieren para solicitar un prestamo personal?", 
    answer: "Para iniciar tu solicitud necesitas presentar: identificación oficial vigente (INE o pasaporte), comprobante de domicilio no mayor a tres meses, comprobantes de ingresos (recibos de nómina, estados de cuenta o constancia de ingresos según tu actividad laboral), y documentación complementaria que nuestro equipo te indicará según tu perfil específico para agilizar la evaluación." 
  },
  { 
    question: "Cuanto tiempo tarda la evaluacion de una solicitud?", 
    answer: "Una vez que recibimos tu documentación completa, nuestro equipo de análisis financiero realiza una evaluación exhaustiva y generalmente entregamos una respuesta preliminar entre 24 y 48 horas hábiles. En casos que requieran revisión adicional, te mantendremos informado durante todo el proceso." 
  },
  { 
    question: "Cuales son los requisitos generales para ser cliente de APX SF?", 
    answer: "Para formar parte de APX SF, los requisitos generales son: ser mayor de edad (18 años o más), contar con identificación oficial vigente, presentar comprobante de domicilio actualizado, proporcionar información financiera básica que respalde tu capacidad de pago, y cumplir con las políticas de crédito responsables que garantizan un financiamiento adecuado a tu situación." 
  },
  { 
    question: "Cuales son las opciones para realizar pagos?", 
    answer: "Ofrecemos múltiples opciones para tu comodidad: transferencia electrónica desde cualquier banco, depósito en ventanilla en las sucursales autorizadas, pago mediante código QR en nuestras plataformas digitales, y cargo automático programado según tu conveniencia. Todos los métodos quedan especificados en tu contrato para mayor transparencia." 
  },
  { 
    question: "Que sucede si tengo dificultades para pagar?", 
    answer: "Entendemos que pueden surgir imprevistos. Nuestro equipo de atención al cliente revisa personalmente cada caso para ofrecer alternativas de reestructuración o planes de pago flexibles, siempre con el objetivo de proteger tu estabilidad financiera y mantener una relación de confianza. Te recomendamos contactarnos apenas identifiques alguna dificultad." 
  },
];

export default function EducacionFinancieraPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Conocimiento para Todos"
        title="Educacion"
        highlight="Financiera"
        description="En APX SF creemos que el conocimiento financiero es un derecho. Por eso compartimos recursos gratuitos para ayudar a tomar mejores decisiones economicas."
      />
      <section className="mx-auto w-full max-w-site px-4 py-16">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">Recursos</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-brand-800">Guias y Articulos Educativos</h2>
        </div>
        <FeatureGrid items={resources} />
      </section>

      <section className="bg-brand-50 py-16">
        <div className="mx-auto grid w-full max-w-site gap-10 px-4 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-brand-800">Preguntas Frecuentes</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Respuestas claras a las dudas mas comunes sobre nuestros servicios y el proceso de financiamiento.
            </p>
            <Link to="/preguntas-frecuentes" className="mt-6 inline-flex items-center gap-2 rounded-md bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
              Ver todas las preguntas <i className="ri-arrow-right-line" />
            </Link>
          </div>
          <div className="lg:col-span-3">
            <FaqList items={faqPreview} />
          </div>
        </div>
      </section>
    </Layout>
  );
}
