import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import NewsList from "../components/NewsList";

const news = [
  {
    date: "20 Mar 2026",
    category: "Empresa",
    title: "APX SF refuerza su compromiso con la transparencia financiera",
    description: "La compañía ha implementado nuevas políticas internas de comunicación clara, asegurando que cada cliente comprenda a detalle los términos de su crédito. Además, se han adoptado mejores prácticas en atención al cliente, incluyendo capacitación continua para asesores y canales digitales que permiten un acompañamiento más cercano y transparente durante todo el proceso de financiamiento.",
  },
  {
    date: "10 Mar 2026",
    category: "Tecnologia",
    title: "Nueva plataforma digital agiliza la atencion al cliente",
    description: "APX SF lanza su nueva plataforma digital que reduce significativamente los tiempos de respuesta en la evaluación de solicitudes y consultas. La herramienta incorpora tecnología de cifrado avanzado para fortalecer la seguridad de los datos personales, permitiendo a los clientes gestionar sus préstamos de manera ágil, segura y desde cualquier dispositivo.",
  },
  {
    date: "25 Feb 2026",
    category: "Responsabilidad Social",
    title: "Programa de educacion financiera supera 15,000 beneficiarios",
    description: "El programa de educación financiera de APX SF ha alcanzado la cifra de 15,000 beneficiarios, consolidándose como una iniciativa clave para promover el manejo responsable del crédito y el ahorro. Se ha ampliado su alcance mediante talleres presenciales en comunidades, recursos en línea accesibles las 24 horas y alianzas con instituciones educativas que permiten llevar estos conocimientos a más familias mexicanas.",
  },
];

export default function NoticiasPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Actualidad"
        title="Noticias y"
        highlight="Novedades"
        description="Novedades corporativas, iniciativas sociales y avances tecnologicos de APX SF."
      />
      <section className="mx-auto w-full max-w-site px-4 py-16">
        <NewsList items={news} />
      </section>
    </Layout>
  );
}
