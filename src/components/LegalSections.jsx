export default function LegalSections({ sections }) {
  return (
    <div className="space-y-7">
      {sections.map((section, index) => (
        <section key={section.title} className="border-b border-brand-100 pb-7 last:border-0">
          <h2 className="font-display text-2xl font-semibold text-brand-800">
            {index + 1}. {section.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">{section.content}</p>
        </section>
      ))}
    </div>
  );
}
