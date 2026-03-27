import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import FaqList from "../components/FaqList";

const faqs = [
  {
    question: "¿Qué documentos se requieren para solicitar un préstamo?",
    answer: "Para iniciar tu solicitud necesitas presentar: identificación oficial vigente (INE o pasaporte), comprobante de domicilio no mayor a tres meses, comprobantes de ingresos (recibos de nómina, estados de cuenta o constancia de ingresos según tu actividad laboral), y dependiendo de tu perfil, pueden solicitarse documentos adicionales como referencias personales o comprobantes de antigüedad laboral.",
  },
  {
    question: "¿Cuánto tarda la evaluación de una solicitud?",
    answer: "Una vez que recibimos tu documentación completa, nuestro equipo realiza un análisis financiero y generalmente emitimos una respuesta preliminar entre 24 y 48 horas hábiles. En casos que requieran revisión adicional, te mantendremos informado durante todo el proceso.",
  },
  {
    question: "¿Qué opciones existen para realizar pagos?",
    answer: "Ofrecemos múltiples opciones para tu comodidad: transferencia electrónica desde cualquier banco, depósito en ventanilla en sucursales autorizadas, pago mediante código QR en nuestra plataforma digital, y cargo automático programado. El esquema exacto se define en tu contrato y puedes consultarlo en todo momento.",
  },
  {
    question: "¿Qué pasa si tengo dificultades para pagar?",
    answer: "Entendemos que pueden surgir imprevistos. Nuestro equipo de atención puede revisar alternativas de reestructuración o planes de pago flexibles, con el objetivo de proteger tu estabilidad financiera y evitar mayor afectación crediticia. Te recomendamos contactarnos apenas identifiques alguna dificultad.",
  },
  {
    question: "¿Cómo protege APX SF mis datos personales?",
    answer: "Aplicamos estrictos controles técnicos y administrativos conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), además de contar con políticas internas de seguridad, cifrado de información y acceso restringido para garantizar la confidencialidad de tus datos.",
  },
  {
    question: "¿Cuál es el monto máximo que puedo solicitar?",
    answer: "El monto máximo depende de tu capacidad de pago, historial crediticio y perfil financiero. Nuestro asesor realizará un análisis personalizado para ofrecerte un préstamo que se ajuste a tus necesidades sin comprometer tu estabilidad económica.",
  },
  {
    question: "¿Necesito tener un buen historial crediticio para ser aprobado?",
    answer: "No es requisito indispensable. Evaluamos cada solicitud de manera integral, considerando tu situación financiera actual, ingresos y otros factores. Contamos con opciones para diferentes perfiles, siempre promoviendo un crédito responsable.",
  },
  {
    question: "¿Puedo pagar anticipadamente mi préstamo?",
    answer: "Sí, puedes realizar pagos anticipados sin penalización alguna. Al adelantar pagos, reduces el saldo del capital y los intereses generados, lo que te permite liquidar tu préstamo en menos tiempo si así lo prefieres.",
  },
  {
    question: "¿Cómo sé si mi solicitud fue aprobada?",
    answer: "Te notificaremos vía correo electrónico y mensaje SMS. También puedes consultar el estado de tu solicitud en nuestro portal de clientes o comunicándote con nuestro centro de atención al cliente.",
  },
  {
    question: "¿Qué intereses aplican a los préstamos personales?",
    answer: "Las tasas de interés varían según el perfil del solicitante, el monto solicitado y el plazo de pago. Nuestro asesor te presentará de forma clara y transparente la tasa aplicable, la CAT (Comisión Anual Total) y el costo total del crédito antes de formalizar el contrato.",
  },
  {
    question: "¿Cuánto tiempo tengo para pagar mi préstamo?",
    answer: "Ofrecemos plazos flexibles que van desde 6 hasta 36 meses, dependiendo del monto y tu capacidad de pago. Podemos ayudarte a elegir el plazo que mejor se ajuste a tu presupuesto mensual.",
  },
  {
    question: "¿Puedo solicitar un préstamo si soy trabajador independiente?",
    answer: "Sí, aceptamos solicitudes de trabajadores independientes. En estos casos, se solicitan documentos adicionales como estados de cuenta bancarios, comprobantes de ingresos por honorarios o declaraciones fiscales que respalden tu actividad económica.",
  },
];
export default function PreguntasFrecuentesPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="FAQ"
        title="Preguntas"
        highlight="Frecuentes"
        description="Respuestas claras a las dudas mas comunes sobre servicios, procesos y politicas."
      />
      <section className="mx-auto w-full max-w-site px-4 py-16">
        <FaqList items={faqs} />
      </section>
    </Layout>
  );
}
