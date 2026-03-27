export default function NewsList({ items }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article key={item.title} className="rounded-xl border border-brand-100 bg-white p-6">
          <div className="mb-3 flex items-center gap-2 text-xs">
            <span className="rounded bg-brand-600 px-2 py-1 font-semibold text-white">{item.date}</span>
            <span className="rounded bg-brand-100 px-2 py-1 font-semibold text-brand-600">{item.category}</span>
          </div>
          <h3 className="font-display text-2xl font-semibold text-brand-800">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
        </article>
      ))}
    </div>
  );
}
